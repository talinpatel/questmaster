#!/bin/sh
npm run build
cd ../backend
flask run
