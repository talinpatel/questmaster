# QuestMaster

### Development Setup
Run the following command to install python dependencies:

- ```pip install -r requirements.txt```

In the `frontend` directory, run the following command to install node.js dependencies:

- ```npm install```

### Running the site
1. Move to the `frontend` directory and run the following command to build the frontend files:

- ```cd frontend```

- ```npm run build```

2. Move to the `backend` directory and run the backend server:

- ```cd ../backend```

- ```flask run```

### Logging in
- Employee
  - email: testemployee@student.manchester.ac.uk
  - password: password
- Employer
  - email: test@example.com
  - password: password

### Accessing the database:

The database is now hosted on mysql. App.py in main has been updated for this.
This should help resolve merge issues when data is added to the database in different branches.

Use port 3306.

For reports, use char 's' for student being reported and 'e' for employer being reported

To view the database you can either install DBeaver (https://dbeaver.io/download/) which is free, or DataGrip (https://www.jetbrains.com/datagrip/download/) which has a 30 day free trial.




