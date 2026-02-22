
##  Overall Flow 

1️. **Client sends request**
→ `POST /create-instance` with:

* AWS credentials
* Region
* GitHub repo URL

---

2️. **Backend connects to AWS EC2**
→ Creates an EC2 client using provided credentials.

---

3️. **Find required resources automatically**

* Gets latest Amazon Linux AMI
* Gets default Security Group
* Gets an existing Key Pair

---

4️. **Prepare startup script (UserData)**
→ Script that:

* Installs Docker
* Clones GitHub repo
* Builds Docker image
* Runs container

---

5️. **Launch EC2 instance**
→ Creates a new `t3.micro` instance with:

* Public IP
* Security Group
* Key Pair
* UserData script

---

6️. **Wait until instance is running**
→ Ensures the server is fully started.

---

7️. **Fetch Public IP**
→ Gets the instance’s public IP address.

---

8️. **Send response back**
→ Returns:

* Instance ID
* Public IP
* Success message

---

# In One Line

> User sends request → Backend creates EC2 → EC2 auto installs Docker → Repo deployed → Public IP returned.
