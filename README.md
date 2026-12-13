# Coffee Rating Application

## Project Description
The Coffee Rating Application is a full-stack web application that allows users to view different coffee varieties and vote for their favourite coffee.

## Features
- Displays 6 different coffee varieties.
- Shows coffee descriptions and images.
- Allows users to vote for their favourite coffee.
- Updates vote counts automatically.
- Maintains vote counts after refreshing the page.
- Highlights the coffee with the highest votes.

## Technologies Used
- Python
- Flask
- HTML
- CSS
- JavaScript
- SQLite Database
- REST API

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/items` | Retrieve all coffee items |
| POST | `/items/{id}/vote` | Vote for a coffee |

## How to Run the Project

1. Install the required dependencies:

   `pip install -r requirements.txt`

2. Run the Flask application:

   `python app.py`

3. Open the browser and visit:

   `http://127.0.0.1:5000`

## Project Status
Completed – Basic application functionality and API testing verified.

## Internship
VirtualWorks Lab – Full Stack Development Internship

**Task 3: Coffee Rating Application**