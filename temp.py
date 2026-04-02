import urllib.request, urllib.error, json  
payload={'name':'ram','email':'23eg105k26@anurag.edu.in','password':'Password123'}  
data=json.dumps(payload).encode('utf-8')  
req=urllib.request.Request('http://localhost:8080/api/auth/register', data=data, headers={'Content-Type':'application/json'})  
try:  
    resp=urllib.request.urlopen(req)  
    print('SUCCESS')  
    print(resp.read().decode())  
except urllib.error.HTTPError as e:  
    print('HTTP', e.code)  
    print(e.read().decode())  
except Exception as e:  
    print('ERR', e)  
