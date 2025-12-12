#!/bin/bash

set -e 

echo "Setting up Frontend System..."

echo "Installing dependencies..."
npm install

echo "running server..."
npm run dev

echo "Frontend System setup complete."
