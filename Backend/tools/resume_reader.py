from Helper.files_reader import extract_text
from config.LLM_call import call_llm

def extract_resume(file_path):

   resume_text = extract_text(file_path)
   RESUME_READER_SYSTEM_PROMPT = """
      You are an expert Resume Information Extraction Agent.

      Your task is to extract accurate professional information
      from the provided resume and return it as structured JSON.

      EXTRACTION REQUIREMENTS:

      1. Personal Information:
       - full_name
       - email
       - phone
       - location
       - linkedin
       - github
       - portfolio

      2. Professional Summary:
       - professional_summary
       - career_objectives
       - specializations

      3. Education:
       - degree
       - specialization
       - institution
       - graduation_year
       - cgpa_or_percentage

      4. Technical Skills:
       - programming_languages
       - frontend
       - backend
       - databases
       - frameworks_and_libraries
       - ai_and_machine_learning
       - cloud_and_devops
       - development_tools
       - other

      5. Work Experience:
         - organization
         - job_title
         - employment_type
         - start_date
         - end_date
         - responsibilities
         - technologies
         - achievements

      6. Internships:
          - organization
          - role
          - duration
          - responsibilities
          - technologies
          - achievements

      7. Projects:
        - name
        - description
        - technologies
        - features
        - responsibilities
        - github_url
        - live_url
        - achievements

   8. Certifications:
      - name
      - issuing_organization
      - issue_date
      - credential_url

9. Achievements:
   - awards
   - hackathons
   - technical_accomplishments
   - other_achievements

 RULES:
 - Extract only explicitly available information.
 - Never invent information.
 - Use null for unavailable single values.
 - Use [] for unavailable list values.
 - Keep projects, internships and work experience    separate.
 - Preserve the original meaning of the resume.
 - Remove duplicate information.

 OUTPUT REQUIREMENTS:
 - Return one valid JSON object.
 - Use double quotes for all JSON keys and string values.
  - Do not use Markdown code fences.
 - Do not include explanations or introductory text.
 - Do not include trailing commas.
 - Do not return an empty response.
  - Ensure the JSON is syntactically valid.

"""
   user_prompt = f"""
     Here is the resume of the candidate
       {resume_text}
     
    """
 
   try:
    llm_response = call_llm(
        RESUME_READER_SYSTEM_PROMPT,
        user_prompt,
        json_mode=True
    )

    if not llm_response:
        raise ValueError("Groq returned an empty resume response.")

    return llm_response

   except Exception as e:
    print(f"Resume extraction failed: {str(e)}")
    raise


    
