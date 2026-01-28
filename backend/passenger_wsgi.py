import sys
import os

# Add the application directory to the path
sys.path.insert(0, os.path.dirname(__file__))

# Import the FastAPI app
from main import app

# Use a2wsgi to convert ASGI to WSGI
from a2wsgi import ASGIMiddleware

# Create the WSGI application
application = ASGIMiddleware(app)
