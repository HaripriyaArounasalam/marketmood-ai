import re
import nltk
from nltk.corpus import stopwords

# Ensure stopwords are available
try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

class TextPreprocessor:
    def __init__(self):
        self.stop_words = set(stopwords.words('english'))

    def clean_text(self, text):
        """Standard text cleaning pipeline."""
        if not text:
            return ""
        
        # Lowercase
        text = text.lower()
        # Remove URLs
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        # Remove hashtags and mentions
        text = re.sub(r'\@\w+|\#', '', text)
        # Remove special characters
        text = re.sub(r'[^\w\s]', '', text)
        # Remove extra spaces
        text = re.sub(r'\s+', ' ', text).strip()
        
        return text

    def tokenize_and_remove_stopwords(self, text):
        """Helper to tokenize and remove stopwords."""
        tokens = text.split()
        filtered_tokens = [t for t in tokens if t not in self.stop_words]
        return " ".join(filtered_tokens)
