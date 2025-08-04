import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Checklist from '@/models/Checklist';

export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');
    const email = searchParams.get('email');
    
    if (!username || !email) {
      return NextResponse.json(
        { error: 'Username and email are required' },
        { status: 400 }
      );
    }

    // Find all checklists for this user, sorted by most recent first
    const checklists = await Checklist.find({ username, email })
      .sort({ updatedAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: checklists,
      count: checklists.length
    });

  } catch (error) {
    console.error('Error fetching checklist history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch checklist history' },
      { status: 500 }
    );
  }
} 