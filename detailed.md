 Now let’s go **API by API** (AWS SDK commands) and understand how each one works in your flow.

You are using services from **Amazon Web Services**, specifically **Amazon EC2**.

---

#  1. `DescribeImagesCommand`

###  Purpose: Get Latest Amazon Linux AMI

###  Flow:

1. Sends request to AWS EC2.
2. Filters images:

   * Owner = `amazon`
   * Name pattern = Amazon Linux 2
   * State = available
3. AWS returns a list of matching AMIs.
4. You sort them by `CreationDate`.
5. You pick the newest one.

###  Why?

Because EC2 needs an **AMI ID** to launch a server.
AMI = OS template (like Ubuntu, Amazon Linux, etc.)

---

#  2️. `DescribeSecurityGroupsCommand`

###  Purpose: Get Default Security Group

###  Flow:

1. Sends request to EC2.
2. Filters by:

   * group-name = `default`
3. AWS returns the default security group.
4. You extract `GroupId`.

###  Why?

Security Group controls:

* Which ports are open (80, 22, 5173, etc.)
* Who can access the server

Without this → instance can't accept traffic.

---

#  3️. `DescribeKeyPairsCommand`

###  Purpose: Get Available Key Pair

###  Flow:

1. Sends request to EC2.
2. AWS returns list of key pairs in that region.
3. You pick the first one.
4. If none exists → throw error.

###  Why?

Key Pair is required to:

* SSH into EC2
* Securely authenticate access

---

#  4️. `RunInstancesCommand`

###  Purpose: Create the EC2 Instance

###  Flow:

1. Sends launch request to EC2.
2. Provides:

   * AMI ID
   * Instance type (`t3.micro`)
   * Key Pair
   * Security Group
   * Public IP enabled
   * UserData script
3. AWS provisions:

   * Virtual machine
   * Storage
   * Networking
4. Returns:

   * `InstanceId`

###  This is the main action

This is where the server is actually created.

---

#  5️. `waitUntilInstanceRunning()`

###  Purpose: Wait for server to fully start

###  Flow:

1. Polls AWS every few seconds.
2. Checks instance state.
3. Waits until state = `running`.
4. Stops waiting once ready.

###  Why?

If you don’t wait:

* Public IP may not be assigned yet
* Server might not be accessible

---

#  6️. `DescribeInstancesCommand`

###  Purpose: Get Public IP

###  Flow:

1. Sends request with Instance ID.
2. AWS returns full instance details.
3. You extract:

   * `PublicIpAddress`
4. Send it back to client.

###  Why?

You need the public IP to access:

```
http://PUBLIC_IP:5173
```

---

#  Full API Execution Order

```
1️. DescribeImagesCommand
2️. DescribeSecurityGroupsCommand
3️. DescribeKeyPairsCommand
4️. RunInstancesCommand
5️. waitUntilInstanceRunning
6️. DescribeInstancesCommand
```

---

#  Super Simple Mental Model

Think of it like building a house:

1. Choose land template - AMI
2. Choose security gate - Security Group
3. Get house key - Key Pair
4. Build house - RunInstances
5. Wait until ready
6. Get house address - Public IP

---

