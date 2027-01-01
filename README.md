# Service Help Desk System

A web-based **Service Help Desk System** that allows users to submit and
track service requests and enables administrators to manage those
requests from a central interface.

The application provides separate workflows for users and
administrators. Users can raise new requests, review their requests,
delete requests and reopen previously closed requests. Administrators
can view service requests, search by requester name and close open
requests.

## Features

### User

-   Login to the application.
-   View submitted service requests.
-   Raise a new service request by entering a description and details.
-   Reopen a closed request by providing a justification.
-   Delete a service request.
-   Log out of the application.

### Administrator

-   Login to the application.
-   View service requests submitted by users.
-   Search service requests by requester name.
-   Close open service requests.
-   Log out of the application.

## Technology and Tools

The repository and project screenshots show the following technologies
and tools:

-   **Frontend:** React
-   **Backend:** ASP.NET Core Web API
-   **Data access:** Capstone.DAL
-   **Language:** C#
-   **IDE / Development:** Visual Studio and Visual Studio Code
-   **Version control:** Git
-   **Repository hosting:** Azure Repos
-   **CI/CD:** Azure Pipelines

> Configure the database provider and connection string according to the
> settings used in your local project. The project document does not
> specify the database configuration.

## Repository Structure

The Azure Repos screenshot shows this repository structure:

``` text
ServiceHelpDeskSystem/
│
├── Capstone.API/          # Backend API project
├── Capstone.DAL/          # Data access layer
├── Capstone.React/        # React frontend
├── .gitignore
├── azure-pipelines.yml    # Azure Pipelines build/deployment definition
└── CapstoneSolution.sln   # Visual Studio solution
```

## Application Screens

The project document includes the following application screens:

1.  **Login Page** -- User authentication.
2.  **Admin Service Request Page** -- Displays service requests and
    their status, with an action to close open requests.
3.  **Admin Search Function** -- Allows an administrator to search
    requests by requester name.
4.  **User Service Request Page** -- Displays the logged-in user's
    requests with actions to reopen or delete them.
5.  **Raise New Request Page** -- Form for submitting a request
    description and details.
6.  **Re-Open Request Page** -- Displays the selected closed request and
    accepts a justification before reopening it.
7.  **Delete Request Page** -- Confirmation screen for deleting a
    selected request.

## Getting Started

### Prerequisites

Install the following tools before running the project:

-   Git
-   .NET SDK compatible with the solution
-   Node.js and npm
-   Visual Studio or Visual Studio Code
-   The database engine/provider configured by the project

### 1. Clone the repository

``` bash
git clone <YOUR_AZURE_REPOS_OR_GITHUB_REPOSITORY_URL>
cd ServiceHelpDeskSystem
```

### 2. Run the backend API

Open `CapstoneSolution.sln` in Visual Studio, or use the .NET CLI from
the repository root.
 
``` bash
dotnet restore
dotnet build
```

Run the API project:

``` bash
dotnet run --project Capstone.API
```

If the API requires a database, configure the connection string and any
required database migrations or setup before running it. Use the actual
configuration and migration instructions present in the project.

### 3. Run the React frontend

Open a terminal in the frontend folder:

``` bash
cd Capstone.React
npm install
npm run dev
```


## Typical Workflow

1.  A user signs in.
2.  The user submits a service request with a description and details.
3.  The request appears in the user's request list and the
    administrator's request list.
4.  The administrator reviews the request and can search for it by
    requester name.
5.  The administrator closes the request after it has been handled.
6.  The user can view the request and reopen it with a justification if
    further assistance is needed.
7.  The user can delete a request through the delete confirmation
    screen.


## Author

**Anurag Yadav**
