import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Checklist from '@/models/Checklist';

export async function POST(request) {
  try {
    await connectDB();
    
    const { username, email, checklistData } = await request.json();
    
    if (!username || !email || !checklistData) {
      return NextResponse.json(
        { error: 'Username, email, and checklist data are required' },
        { status: 400 }
      );
    }

    // Always create a new checklist entry for history tracking
    const checklist = new Checklist({
      username,
      email,
      checklistData
    });
    await checklist.save();

    return NextResponse.json({
      success: true,
      message: 'Checklist saved successfully',
      data: checklist
    });

  } catch (error) {
    console.error('Error saving checklist:', error);
    return NextResponse.json(
      { error: 'Failed to save checklist' },
      { status: 500 }
    );
  }
}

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

    const checklist = await Checklist.findOne({ username, email });
    
    if (!checklist) {
      return NextResponse.json({
        success: true,
        data: null,
        message: 'No checklist found for this user'
      });
    }

    return NextResponse.json({
      success: true,
      data: checklist
    });

  } catch (error) {
    console.error('Error fetching checklist:', error);
    return NextResponse.json(
      { error: 'Failed to fetch checklist' },
      { status: 500 }
    );
  }
} 