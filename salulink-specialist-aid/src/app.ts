import express from 'express';
import { ClaimsComponent } from './components/claims';
import { ConditionsComponent } from './components/conditions';
import { DocumentationComponent } from './components/documentation';

const app = express();
const port = process.env.PORT || 3000;

// Middleware for parsing JSON requests
app.use(express.json());

// Initialize components
const claimsComponent = new ClaimsComponent();
const conditionsComponent = new ConditionsComponent();
const documentationComponent = new DocumentationComponent();

// Define routes
app.post('/api/claims', (req, res) => {
    // Logic to handle claims
    claimsComponent.handleClaim(req.body)
        .then(result => res.status(200).json(result))
        .catch(error => res.status(500).json({ error: error.message }));
});

app.post('/api/conditions', (req, res) => {
    // Logic to handle conditions
    conditionsComponent.analyzeCondition(req.body)
        .then(result => res.status(200).json(result))
        .catch(error => res.status(500).json({ error: error.message }));
});

app.post('/api/documentation', (req, res) => {
    // Logic to handle documentation
    documentationComponent.uploadEvidence(req.body)
        .then(result => res.status(200).json(result))
        .catch(error => res.status(500).json({ error: error.message }));
});

// Start the server
app.listen(port, () => {
    console.log(`SaluLink Specialist Aid app listening at http://localhost:${port}`);
});