import OpenAI from "openai";
// Import necessary modules and dependencies
import { OpenAIStream, StreamingTextResponse } from "ai";
// Assuming ChatOllama is used for Ollama model interactions
import { ChatOllama } from "@langchain/community/chat_models/ollama";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { BytesOutputParser } from "@langchain/core/output_parsers";
// Import your REST API handler, assuming it's defined elsewhere
import { handleRESTAPIRequest } from "../../../lib/restApiHandler";
import { NextResponse } from "next/server";
import { createXai } from "@ai-sdk/xai";
import axios from 'axios';

// IMPORTANT! Set the runtime to edge
export const runtime = "edge";
export const dynamic = "force-dynamic";

export const maxDuration = 30;

export async function POST(req: Request) {
    const { message } = await req.json();

    if( !message || !message.length ) {
      return NextResponse.json({ error: "Messages are required" }, { status: 400 });
    }
    const messages = [
      { role: 'system', content: `You are a financial analyzer AI assistant. You can only answer about financial analytics using Alpha Vantage. my alpha vantage API key is ${process.env.ALPHA_VANTAGE_API_KEY}` }
    ];
    const newMessage = { role: 'user', content: message };
    messages.push(newMessage);
    try {
      const response = await axios.post('https://api.x.ai/v1/chat/completions', {
        messages,
        model: 'grok-4-latest',
        stream: false,
        temperature: 0,
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.XAI_API_KEY}`, // Replace with your API key
        },
      });

      return NextResponse.json(response.data);
    } catch (error) {
      return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}
