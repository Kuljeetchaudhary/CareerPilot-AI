
from Helper.files_reader import extract_text
from config.LLM_call import call_llm
from schema.JD_schema_ import JobDescription

def extract_jd(file_path):

    # Step 1: Extract text from JD file
    jd_text = extract_text(file_path)

    # Step 2: Validate extracted text
    if not jd_text.strip():
        raise ValueError("JD file is empty")

    # Step 3: System prompt
    system_prompt = """
    You are an expert Job Description information extractor.

    Extract structured information from the provided job description.

    Return valid JSON with exactly these fields:

    {
        "job_title": null,
        "company": null,
        "location": null,
        "experience": {
            "minimum": null,
            "maximum": null
        },
        "required_skills": [],
        "preferred_skills": [],
        "responsibilities": [],
        "qualifications": [],
        "education": null,
        "employment_type": null,
        "salary_range": null,
        "job_description": null
    }

    Rules:
    1. Do not invent information.
    2. Use null for missing optional values.
    3. Use empty lists for missing list fields.
    4. Experience minimum and maximum must be integers or null.
    5. Separate required skills from preferred skills.
    6. Extract responsibilities and qualifications separately.
    7. Return only valid JSON.
    """

    # Step 4: User prompt
    user_prompt = f"""
    JOB DESCRIPTION:

    Extract structured information from this job description:

    {jd_text}
    """

    # Step 5: Call LLM
    llm_response = call_llm(
        system_prompt,
        user_prompt,
        json_mode=True
    )

    # Step 6: Validate JSON using Pydantic
    jd_data = JobDescription.model_validate_json(llm_response)

    # Step 7: Return structured JD
    return jd_data
