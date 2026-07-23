<#
Downloads a private Maven distribution into .maven/ and runs the backend without requiring system Maven.
Usage:
  PowerShell -ExecutionPolicy Bypass -File run-backend.ps1
#>
$ErrorActionPreference = 'Stop'

$mavenVersion = '3.9.5'
$mavenDir = Join-Path $PSScriptRoot ".maven\apache-maven-$mavenVersion"
$zipPath = Join-Path $PSScriptRoot ".maven\apache-maven-$mavenVersion-bin.zip"

if (-not (Test-Path $mavenDir)) {
    Write-Host "Downloading Maven $mavenVersion..."
    New-Item -ItemType Directory -Path (Join-Path $PSScriptRoot ".maven") -Force | Out-Null
    $url = "https://archive.apache.org/dist/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip"
    Invoke-WebRequest -Uri $url -OutFile $zipPath
    Write-Host "Extracting Maven..."
    Expand-Archive -Path $zipPath -DestinationPath (Join-Path $PSScriptRoot ".maven") -Force
    Remove-Item $zipPath -Force
}

$mvnCmd = Join-Path $mavenDir 'bin\mvn.cmd'
if (-not (Test-Path $mvnCmd)) {
    Write-Error "Maven executable not found at $mvnCmd"
    exit 1
}

Write-Host "Starting backend using local Maven..."
& $mvnCmd -f "$PSScriptRoot\backend\pom.xml" spring-boot:run