import os
from groq import Groq
from dotenv import load_dotenv
import time
import re

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError("GROQ API KEY NOT FOUND")

# Create Groq client
client = Groq(api_key=api_key)


# Model
MODEL = os.getenv("MODEL", "llama-3.3-70b-versatile")


def call_llm(system_prompt, user_prompt,json_mode=False,stream=False):
    
    response_args = {}


    if json_mode:
        response_args["response_format"] = {
            "type": "json_object"
        }

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": system_prompt
            },
            {
                "role": "user",
                "content": user_prompt
            }
        ],
        temperature=0,
        stream=stream,
        **response_args
    )
    
    
    if stream:

        def generate():
            for chunk in response:
                content = chunk.choices[0].delta.content

                if content:
                    yield content

        return generate()

    return response.choices[0].message.content



           
        

