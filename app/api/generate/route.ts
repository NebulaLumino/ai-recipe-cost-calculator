"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { originalYield, targetYield, ingredientList, unitPrices, laborRate, overheadMultiplier, wastePercentage } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a professional restaurant chef and food cost analyst with deep knowledge of recipe costing, culinary math, food cost percentages, and restaurant profitability optimization." },
        { role: "user", content: `Generate a comprehensive recipe cost analysis with scaling calculations.

**Recipe Data:**
- Original yield: ${originalYield} servings
- Target yield: ${targetYield} servings
- Labor rate: ${laborRate}
- Overhead multiplier: ${overheadMultiplier}
- Waste percentage: ${wastePercentage}
- Ingredients:
${ingredientList || "Not provided — use typical restaurant ingredient costs"}
- Unit prices:
${unitPrices || "Not provided — estimate market-standard prices"}

Generate a detailed analysis covering ALL of the following:

## 1. Scaled Ingredient Quantities
Show original quantity vs. scaled quantity for each ingredient when scaling from ${originalYield} to ${targetYield} servings. Use proper culinary scaling formulas.

## 2. Cost Per Serving Breakdown
Detailed cost breakdown per serving including:
- Ingredient cost per serving
- Labor cost per serving (using ${laborRate})
- Overhead allocation (using ${overheadMultiplier} multiplier)
- Total cost per serving

## 3. Menu Price Recommendation
Suggested menu prices at different food cost percentage targets (25%, 28%, 30%, 32%, 35%). Explain the pricing strategy and psychology.

## 4. Food Cost Percentage Analysis
Calculate food cost % for each pricing tier. Explain what food cost % is healthy for ${targetYield}-servings batch production and why.

## 5. Profitability Analysis
Gross margin per serving, gross margin per batch run, and annual profitability projection assuming a certain number of services per week.

## 6. Waste Reduction Tips
Specific, actionable tips to reduce waste in scaling from ${originalYield} to ${targetYield}, including yield improvement techniques, portion control, and prep efficiency.

Format as clean markdown with tables for ingredient quantities and cost breakdowns.` },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
