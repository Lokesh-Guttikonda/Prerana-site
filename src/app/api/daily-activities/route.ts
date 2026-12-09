export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { DailyActivityItem, DailyActivityType } from "@/data";

const VALID_TYPES: DailyActivityType[] = [
  "word_of_the_day",
  "moral_story",
  "amazing_fact",
  "bhagavad_gita",
];

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, dailyActivities: db.dailyActivities || [] });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch daily activities" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.type || !VALID_TYPES.includes(body.type)) {
      return NextResponse.json(
        { success: false, error: "Valid type (word_of_the_day, moral_story, amazing_fact, or bhagavad_gita) is required" },
        { status: 400 }
      );
    }

    const db = getDb();
    const existing = db.dailyActivities || [];

    const storyImgs: string[] = Array.isArray(body.storyImages)
      ? body.storyImages.filter(Boolean)
      : body.cardImage
      ? [body.cardImage]
      : [];

    const newItem: DailyActivityItem = {
      id: body.id || `daily-${Date.now()}`,
      type: body.type,
      date: body.date || new Date().toISOString().split("T")[0],
      active: body.active !== undefined ? Boolean(body.active) : true,
      cardImage:
        body.cardImage ||
        storyImgs[0] ||
        (body.type === "word_of_the_day"
          ? "/images/daily/word-bravery.jpg"
          : body.type === "moral_story"
          ? "/images/daily/story-wooden-chessboard.jpg"
          : body.type === "amazing_fact"
          ? "/images/daily/fact-asiatic-lions.jpg"
          : undefined),

      // Word of Wisdom fields
      word: body.word,
      phonetic: body.phonetic,
      meaning: body.meaning,
      wordBreakdown: body.wordBreakdown,
      usageHome: body.usageHome,
      usageWork: body.usageWork,
      simpleSentence: body.simpleSentence,
      callToAction: body.callToAction,

      // Moral Story fields (1 or 2 pictures!)
      storyTitle: body.storyTitle,
      storyCategory: body.storyCategory,
      storyText: body.storyText,
      moral: body.moral,
      storyImages: storyImgs,

      // Amazing Fact fields
      factTitle: body.factTitle,
      indiaFactTitle: body.indiaFactTitle,
      indiaFactText: body.indiaFactText,
      worldFactTitle: body.worldFactTitle,
      worldFactText: body.worldFactText,

      // Gita fields
      chapterVerse: body.chapterVerse,
      sanskrit: body.sanskrit,
      transliteration: body.transliteration,
      englishMeaning: body.englishMeaning,
      teluguMeaning: body.teluguMeaning,
      practicalLesson: body.practicalLesson,
    };

    let updated = existing;
    if (newItem.active) {
      updated = updated.map((item) =>
        item.type === newItem.type ? { ...item, active: false } : item
      );
    }
    updated = [newItem, ...updated];

    saveDb({ dailyActivities: updated });
    return NextResponse.json({ success: true, item: newItem, dailyActivities: updated }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create daily activity" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "id is required" }, { status: 400 });
    }

    const db = getDb();
    const targetItem = (db.dailyActivities || []).find((item) => item.id === body.id);
    if (!targetItem) {
      return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
    }
    const itemType = targetItem.type;

    const updated = (db.dailyActivities || []).map((item) => {
      if (item.id === body.id) {
        const merged = { ...item, ...body };
        if (Array.isArray(body.storyImages) && body.storyImages.length > 0 && !body.cardImage) {
          merged.cardImage = body.storyImages[0];
        }
        return merged;
      }
      if (body.active === true && item.type === itemType && item.id !== body.id) {
        return { ...item, active: false };
      }
      return item;
    });

    saveDb({ dailyActivities: updated });
    return NextResponse.json({ success: true, dailyActivities: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update daily activity" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "id param is required" }, { status: 400 });
    }

    const db = getDb();
    const index = (db.dailyActivities || []).findIndex((item) => item.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
    }
    const updated = (db.dailyActivities || []).filter((item) => item.id !== id);
    saveDb({ dailyActivities: updated });

    return NextResponse.json({ success: true, dailyActivities: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete daily activity" }, { status: 500 });
  }
}
