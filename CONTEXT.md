# Blanket Run — Frontend Context Rules
- Stack: Plain HTML5 + Bootstrap 5.3 CDN + Vanilla JavaScript (ES6). NO npm, NO React, NO Tailwind.
- API Base URL: `http://localhost:8080/api` (switch to AWS endpoint when deployed).
- Hackathon Rules: WeMakeDevs AWS Winter Hacks. Must visibly demonstrate:
  1. Double-claim prevention (HTTP 409 Conflict from DynamoDB conditional write).
  2. Dynamic shelter requirements (conflict flagged when new qty < reserved + delivered).
- Exact DynamoDB / JSON Field Names (DO NOT RENAME):
  - Donation: `donationId`, `collectionPoint`, `itemType`, `quantity`, `availableQuantity`, `location`, `status`
  - ShelterRequest: `requestId`, `shelterName`, `itemType`, `requestedQuantity`, `reservedQuantity`, `deliveredQuantity`, `location`, `status`
  - Pickup: `pickupId`, `donationId`, `requestId`, `volunteerId`, `quantity`, `status`, `claimedAt`
- State Rules:
  - Always re-fetch via GET after any POST/PUT succeeds or returns 409.
  - Keep `volunteerId` in `localStorage`.
  - Disable buttons during API calls and display `data.message` on errors.