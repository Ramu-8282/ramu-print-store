# Paper Yard
A responsive art-print shop for Docker and Git practice. Six locally bundled prints, category filters, and a shopping bag with quantities and INR subtotals. Bag contents persist in this browser. No accounts, payments, database or npm dependencies.

## Put the source in GitHub
On Windows, extract the archive. Create a GitHub repository called ramu-print-store under Ramu-8282. On its Quick setup page choose “uploading an existing file” (or Add file → Upload files for an initialized repo). Drag the site folder, Dockerfile and README.md together from **inside** the extracted project folder. Commit to main. Confirm Dockerfile sits at the repo root alongside site/.

## Build and run on EC2
For a public repo, run the following in the EC2 shell. For a private repo, clone using the GitHub authentication method configured on that instance.

    git clone https://github.com/Ramu-8282/ramu-print-store.git
    cd ramu-print-store
    docker build -t ramu252/storefront:v2 .
    docker run -d --name paper-yard-v2 -p 127.0.0.1:8082:80 ramu252/storefront:v2
    curl -fsS http://localhost:8082/ | head

The build context is the cloned repository. The Dockerfile copies the entire site directory, including the CSS, JavaScript and art. Version v1 was your single-heading exercise. Use the new v2 tag for this shop.

## See the EC2 site from Windows
In a new PowerShell window, replace the key path and host below with those for your running instance. Use ubuntu instead of ec2-user if appropriate.

    ssh -i "C:\path\your-key.pem" -L 8082:127.0.0.1:8082 ec2-user@YOUR_EC2_PUBLIC_DNS

Keep the connection open and browse to http://localhost:8082. Choose Nature, add Olive Grove twice and open Bag. The subtotal should be ₹1,380. Refresh to check persistence and narrow the window to see the single-column layout.

## Publish the tested release
From the same EC2 user session that authenticated to Docker Hub:

    docker push ramu252/storefront:v2

For a later Argo CD exercise, use ramu252/storefront:v2 in the Kubernetes Deployment stored in your GitOps repo. The image can be built and tested before Kubernetes is involved.
