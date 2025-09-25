# SaluLink Specialist Aid Documentation Application

## Overview
The SaluLink Specialist Aid application is designed for medical specialists to document conditions, generate ICD-10 coding, and prepare claims with evidence for heart and vasculature chronic conditions. 

## Features
- **Claims Management**: Handle the claim compilation process, including the selection of ICD-10 codes and treatments.
- **Conditions Input**: Manage the input of clinical notes and analyze them using ClinicalBERT.
- **Documentation Support**: Upload supporting evidence and generate final claim PDFs.
- **ICD-10 Code Retrieval**: Interact with the HEART AND VASCULATURE CHRONIC CONDITIONS dataset to retrieve relevant ICD-10 codes.
- **Evidence Management**: Upload and tag supporting evidence files.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd salulink-specialist-aid
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Run the application:
   ```
   npm start
   ```

## Testing
To run the unit tests, use the following command:
```
npm test
```

## License
This project is licensed under the MIT License.