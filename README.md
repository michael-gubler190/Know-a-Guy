# Know-a-Guy
 
A web platform where independent contractors advertise their skills and homeowners find an affordable local professional for the job.
 
## Features
 
- Account sign-up and JWT authentication
- Browse professionals and view their profiles
- Upgrade a client account to a professional account
- Send job requests with a budget, rate type and urgency
- Accept or reject incoming requests as a professional
- Track jobs, with search, date, status, urgency, rate and sort filters
 
## How It Works
 
1. Create an account.
2. Search the list of local professionals.
3. Open the profile that fits best.
4. Submit a job request.
5. The professional accepts or rejects it. If rejected, search again or change the request.
 
## Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Material UI, Redux Toolkit, TanStack Query, nginx |
| Backend | Java 25, Spring Boot 4, Spring Security (JWT), Gradle |
| Database | PostgreSQL 18, Flyway |
| Infrastructure | Docker, Kubernetes (RKE2 on FABRIC) |
 
## Architecture
 
```mermaid
flowchart LR
    U[Browser] -->|NodePort 30080| FS[frontend service]
    FS --> FE["Frontend Deployment (2 replicas)<br/>nginx + access-logger"]
    FE --> BS["backend service (ClusterIP :8080)"]
    BS --> BE["Backend Deployment (3 replicas)"]
    BE --> PS["postgres service (ClusterIP :5432)"]
    PS --> DB["PostgreSQL (1 replica)"]
    DB --> PVC[PersistentVolumeClaim]
    PVC --> PV[PersistentVolume]
```
 
- **Frontend:** each pod runs nginx and an `access-logger` sidecar that tails the nginx access log through a shared `emptyDir` volume.
- **Backend:** three replicas for availability, reachable only inside the cluster.
- **Database:** a single replica with the `Recreate` strategy. A PersistentVolume keeps data across pod restarts.
 
## API
 
| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| GET | `/api/v1/auth/me` | Get the logged-in user | 200 |
| POST | `/api/v1/auth/client/signup` | Create a client account | 201 |
| POST | `/api/v1/auth/login` | Log in | 200 |
| POST | `/api/v1/auth/logout` | Log out | 200 |
| GET | `/api/v1/users/professionals` | List professionals | 200 |
| GET | `/api/v1/users/professionals/{proId}` | Get one professional | 200 |
| PATCH | `/api/v1/users` | Update your profile | 200 |
| PATCH | `/api/v1/users/role/2` | Become a professional | 200 |
| POST | `/api/v1/job` | Create a job request | 201 |
| GET | `/api/v1/job/client/all` | Jobs you requested | 200 |
| GET | `/api/v1/job/professional/all` | Jobs requested of you | 200 |
| PATCH | `/api/v1/job/{jobId}/accept` | Accept a job | 200 |
| PATCH | `/api/v1/job/{jobId}/reject` | Reject a job | 200 |
 
## Limitations and Future Work
 
The original plan was to combine data from third-party sources with profiles created on the platform. No free, accessible API for local professional data was available, so the app currently supports direct account creation only. Further development and polish are planned.
 
## Author
 
Michael Gubler
 
