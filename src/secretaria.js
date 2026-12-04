import { GoogleGenAI } from "@google/genai";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { allDefinitions as calendarDefinitions } from "./tools/calendar.js";
import { allDefinitions as emailDefinitions } from "./tools/email.js";

import readLine from "readline";

process.loadEnvFile(join(dirname(fileURLToPath(import.meta.url)), "../.env"));

const allDefinitions = calendarDefinitions.concat(emailDefinitions);
const allDeclarations = allDefinitions.map(definition => definition.declaration);
const allFunctions = Object.fromEntries(allDefinitions.map(definition => [definition.declaration.name, definition.function]));

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY,
});

const contents = [];

const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

while (true) {


    const query = await new Promise((resolve) => {
        rl.question("Você: ", resolve)
    });

    contents.push({
        role: "user",
        parts: [{
            text: query
        }]
    });

    var response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: contents,
        config: {
            tools: [
                {
                    functionDeclarations: allDeclarations
                }
            ]
        }
    });

    while (response.functionCalls) {
        const functionCall = response.candidates[0].content.parts[0].functionCall;

        const functionToExecute = functionCall.name
        const functionParameters = functionCall.args;

        const fn = allFunctions[functionToExecute];
        const result = fn(functionParameters);

        const functionResponse = {
            role: "user",
            parts: [{
                functionResponse: {
                    name: functionToExecute,
                    response: { result }
                }
            }]
        }

        contents.push(functionResponse);

        response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: contents,
            config: {
                tools: [
                    {
                        functionDeclarations: allDeclarations
                    }
                ]
            }
        });

    }
    console.log("IA: " + response.candidates[0].content.parts[0].text);
}