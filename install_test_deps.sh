#!/bin/bash
set -e
cd /app/calculator-app
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
