
$ErrorActionPreference = "Stop"

Write-Host "1. Testing Health Endpoint..."
$health = Invoke-RestMethod -Uri "http://127.0.0.1:8000/health" -Method Get
Write-Host "Health Status: $($health.status)"
Write-Host "--------------------------------"

Write-Host "2. Attempting Login..."
try {
    $loginParams = @{
        username = "admin@nspcreativehub.com"
        password = "admin123"
    }
    $tokenResponse = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/auth/login" -Method Post -Body $loginParams
    $token = $tokenResponse.access_token
    Write-Host "Login Successful. Token received."
}
catch {
    Write-Host "Login Failed: $_"
    exit 1
}
Write-Host "--------------------------------"

Write-Host "3. Generating Certificate..."
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type"  = "application/json"
}

$certData = @{
    student_name    = "Test User"
    project_title   = "Backend Test Project"
    category        = "Developer"
    start_date      = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ss")
    end_date        = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ss")
    technologies    = "Python, FastAPI"
    instructor_name = "Test Instructor"
} | ConvertTo-Json

try {
    $certResponse = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/certificates/generate" -Method Post -Headers $headers -Body $certData
    Write-Host "Certificate Generated Successfully!"
    Write-Host "ID: $($certResponse.certificate_id)"
    Write-Host "PDF Path: $($certResponse.pdf_path)"
}
catch {
    Write-Host "Certificate Generation Failed: $_"
    # Print detailed error if available from the server response
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Server Response: $responseBody"
    }
    exit 1
}
