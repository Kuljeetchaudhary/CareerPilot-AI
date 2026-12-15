
from pathlib import Path
import pymupdf
from docx import Document


def extract_text(file_path):

    file_path = Path(file_path)

    # Check file existence
    if not file_path.exists():
        raise FileNotFoundError(
            f"File not found: {file_path.resolve()}"
        )

    # Check extension
    extension = file_path.suffix.lower()

    print("Reading file:", file_path.name)
    print("Detected extension:", repr(extension))

    # PDF extraction
    if extension == ".pdf":

        text = ""

        with pymupdf.open(file_path) as pdf:
            for page in pdf:
                text += page.get_text()

        return text

    # DOCX extraction
    elif extension == ".docx":

        doc = Document(file_path)

        text = "\n".join(
            paragraph.text for paragraph in doc.paragraphs
        )

        return text

    else:
        raise ValueError(
            f"Unsupported file extension: {extension}"
        )
