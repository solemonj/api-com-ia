param(
    [string]$BaseUrl = $(if ($env:API_BASE_URL) { $env:API_BASE_URL } else { 'http://localhost:3000' }),
    [string]$SummaryDir = ''
)

$ErrorActionPreference = 'Continue'

$scripts = @(
    'k6/tests/health/get-health.test.js',
    'k6/tests/auth/get-me.test.js',
    'k6/tests/auth/post-login.test.js',
    'k6/tests/auth/post-register.test.js',
    'k6/tests/products/get-products.test.js',
    'k6/tests/products/get-product-by-id.test.js',
    'k6/tests/products/post-products.test.js',
    'k6/tests/purchases/get-purchases.test.js',
    'k6/tests/purchases/get-purchase-by-id.test.js',
    'k6/tests/purchases/post-purchases.test.js'
)

Write-Host "Verificando disponibilidade da API em $BaseUrl/api/health ..."
try {
    $health = Invoke-RestMethod -Uri "$BaseUrl/api/health" -Method Get -TimeoutSec 5
    Write-Host "API disponivel (status: $($health.status))."
} catch {
    Write-Error "API indisponivel em $BaseUrl/api/health. Inicie a API com 'npm start' antes de executar os testes k6."
    exit 1
}

if ($SummaryDir -and -not (Test-Path $SummaryDir)) {
    New-Item -ItemType Directory -Force -Path $SummaryDir | Out-Null
}

$results = @()

foreach ($script in $scripts) {
    $name = [System.IO.Path]::GetFileNameWithoutExtension($script)
    Write-Host "`n============================================================"
    Write-Host "Executando: $script"
    Write-Host "============================================================"

    $k6Args = @('run', '-e', "API_BASE_URL=$BaseUrl")
    if ($SummaryDir) {
        $summaryPath = Join-Path $SummaryDir "$name.json"
        $k6Args += @('--summary-export', $summaryPath)
    }
    $k6Args += $script

    & k6 @k6Args
    $exitCode = $LASTEXITCODE

    $results += [PSCustomObject]@{
        Script   = $script
        ExitCode = $exitCode
        Status   = if ($exitCode -eq 0) { 'PASS' } elseif ($exitCode -eq 99) { 'THRESHOLD_FAILED' } else { 'ERROR' }
    }
}

Write-Host "`n============================================================"
Write-Host "Resumo geral da execucao"
Write-Host "============================================================"
$results | Format-Table -AutoSize

if ($results | Where-Object { $_.ExitCode -ne 0 }) {
    exit 1
}
exit 0
