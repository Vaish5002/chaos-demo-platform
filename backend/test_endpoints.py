"""
Simple test script to verify all endpoints
Run after starting the server
"""
import requests
import time

BASE_URL = "http://localhost:8000"

def test_endpoint(method, endpoint, description):
    """Test a single endpoint"""
    url = f"{BASE_URL}{endpoint}"
    print(f"\n{'='*60}")
    print(f"Testing: {description}")
    print(f"{method} {url}")
    print('-'*60)
    
    try:
        if method == "GET":
            response = requests.get(url)
        elif method == "POST":
            response = requests.post(url)
        
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code in [200, 201]:
            print("✅ PASSED")
        else:
            print("❌ FAILED")
        
        return response.status_code in [200, 201]
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return False

def main():
    print("\n🚀 CHAOS DEMO PLATFORM - ENDPOINT TESTING")
    print("="*60)
    
    results = []
    
    # Core endpoints
    results.append(test_endpoint("GET", "/", "Root endpoint"))
    results.append(test_endpoint("GET", "/health", "Health check"))
    
    # Payment endpoints
    results.append(test_endpoint("POST", "/payment?amount=100", "Create payment"))
    results.append(test_endpoint("GET", "/payments", "Get payments"))
    
    # Chaos injection endpoints
    print("\n\n🔥 CHAOS INJECTION TESTS")
    results.append(test_endpoint("POST", "/inject/db-timeout", "DB Timeout"))
    time.sleep(0.5)
    results.append(test_endpoint("POST", "/inject/memory-leak", "Memory Leak"))
    time.sleep(0.5)
    results.append(test_endpoint("POST", "/inject/cpu-spike", "CPU Spike"))
    time.sleep(0.5)
    results.append(test_endpoint("POST", "/inject/missing-env", "Missing ENV"))
    time.sleep(0.5)
    results.append(test_endpoint("POST", "/inject/gateway-failure", "Gateway Failure"))
    time.sleep(0.5)
    results.append(test_endpoint("POST", "/inject/null-pointer", "Null Pointer"))
    time.sleep(0.5)
    results.append(test_endpoint("POST", "/inject/slow-response", "Slow Response (takes ~3s)"))
    
    # Log and status endpoints
    print("\n\n📊 LOG & STATUS TESTS")
    results.append(test_endpoint("GET", "/logs", "Get logs"))
    results.append(test_endpoint("GET", "/failures", "Get failures"))
    results.append(test_endpoint("GET", "/status", "Get status"))
    
    # Summary
    print("\n\n" + "="*60)
    print("📈 TEST SUMMARY")
    print("="*60)
    passed = sum(results)
    total = len(results)
    print(f"Passed: {passed}/{total}")
    print(f"Failed: {total - passed}/{total}")
    
    if passed == total:
        print("\n✅ ALL TESTS PASSED!")
    else:
        print("\n❌ SOME TESTS FAILED")
    
    print("="*60)

if __name__ == "__main__":
    print("\n⚠️  Make sure the server is running:")
    print("   uvicorn main:app --reload --host 0.0.0.0 --port 8000")
    input("\nPress Enter to start testing...")
    main()
