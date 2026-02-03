import os
from dotenv import load_dotenv

load_dotenv()

# Configuration for API keys and services
OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
FIGMA_ACCESS_TOKEN = os.getenv('FIGMA_ACCESS_TOKEN')

# AI Model Configuration
AI_MODELS = {
    'vision': 'gpt-4-vision-preview',
    'text': 'gpt-4-turbo'
}