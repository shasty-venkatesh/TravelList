"use client";

import { useContext, useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import CheckListContext from "./useCheckList"; // Adjust path if needed

function Home() {
  const { checkList, setCheckList } = useContext(CheckListContext);
  const [localChecked, setLocalChecked] = useState({}); // Track local checkbox state
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const travelChecklist = {
    documents: [
      "Passport", "Visa", "Tickets for airline, boat, train, bus",
      "Copies of passport, tickets etc", "Boarding pass", "Driver's licence",
      "Health insurance card", "List of medications, letter prescriber",
      "Travel insurance", "Student card"
    ],
    travelAids: [
      "Suitcases", "Backpack", "Itinerary", "Maps and directions",
      "Language guide", "Travel guide", "Travel pillow", "Sleeping mask",
      "Earplugs", "Travel locks", "Luggage tags", "Pens and paper", "Snacks",
      "Drinks", "Small pocket knife (not in carry-on!)", "Rope", "Expandable clothesline"
    ],
    appliances: [
      "Cellphone", "Cellphone charger", "Photo camera", "Memory card",
      "Camera charger", "Laptop", "iPad or Tablet", "E-reader", "Chargers",
      "Travel adapter", "Power converter", "Travel iron", "Flashlight", "Headphones"
    ],
    clothes: [
      "Underwear", "Socks", "Sleepwear", "Shirts", "Polos", "Jeans", "Trousers",
      "Shorts", "Dresses", "Skirts", "Shoes", "Sneakers", "Flipflops", "Slippers",
      "Jackets", "Coats", "Raincoats", "Belts", "Ties", "Scarves", "Hats", "Gloves"
    ],
    toiletries: [
      "Toothbrush", "Toothpaste", "Dental floss", "Deodorant", "Tweezers (not in carry-on!)",
      "Soap", "Shampoo", "Conditioner", "Towels", "Nailcare", "Glasses",
      "Contact lenses", "Contact lens supplies"
    ],
    health: [
      "Medications", "Pain reliever", "First aid kit", "Insect repellent",
      "Oral Rehydration Solution (ORS)", "Mosquito net", "Birth control", "Condoms",
      "Vaccines", "Health checkup", "Dental checkup", "Vitamins", "Hand sanitizer",
      "Disinfectant"
    ],
  };

  const handleCheck = (category, item) => {
    setLocalChecked(prev => ({
      ...prev,
      [category]: {
        ...(prev[category] || {}),
        [item]: !prev[category]?.[item]
      }
    }));
  };

  // Load existing checklist data when user is authenticated
  useEffect(() => {
    if (session?.user) {
      loadChecklist();
    }
  }, [session]);

  const loadChecklist = async () => {
    try {
      const response = await fetch(
        `/api/checklist?username=${encodeURIComponent(session.user.username)}&email=${encodeURIComponent(session.user.email)}`
      );
      const data = await response.json();
      
      if (data.success && data.data?.checklistData) {
        // Convert the saved data back to checkbox state
        const savedChecked = {};
        Object.entries(data.data.checklistData).forEach(([category, items]) => {
          savedChecked[category] = {};
          items.forEach(item => {
            savedChecked[category][item] = true;
          });
        });
        setLocalChecked(savedChecked);
        setCheckList(data.data.checklistData);
      }
    } catch (error) {
      console.error('Error loading checklist:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!session?.user) {
      setMessage("Please sign in to save your checklist");
      return;
    }

    setIsLoading(true);
    setMessage("");

    const selected = {};

    for (let [category, items] of Object.entries(localChecked)) {
      const checkedItems = Object.entries(items)
        .filter(([_, checked]) => checked)
        .map(([item]) => item);

      if (checkedItems.length > 0) {
        selected[category] = checkedItems;
      }
    }

    try {
      const response = await fetch('/api/checklist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: session.user.username,
          email: session.user.email,
          checklistData: selected
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setCheckList(selected);
        setMessage("✅ Checklist saved successfully! View your history to see all saved checklists.");
        setTimeout(() => setMessage(""), 5000);
      } else {
        setMessage("❌ Failed to save checklist");
      }
    } catch (error) {
      console.error('Error saving checklist:', error);
      setMessage("❌ Error saving checklist");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 mt-[45rem]">
      <h1 className="text-3xl font-bold mb-6 text-stone-800">Travel Checklist</h1>
      
      {!session?.user && (
        <div className="mb-6 p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
          Please sign in to save your checklist to your account.
        </div>
      )}
      
      {message && (
        <div className={`mb-6 p-4 rounded ${
          message.includes('✅') 
            ? 'bg-green-100 border border-green-400 text-green-700' 
            : 'bg-red-100 border border-red-400 text-red-700'
        }`}>
          {message}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {Object.entries(travelChecklist).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h2 className="text-xl font-semibold mb-3 capitalize text-stone-700">
              {category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {items.map((item, index) => (
                <label
                  key={index}
                  className="flex items-start gap-2 text-stone-800"
                >
                  <input
                    type="checkbox"
                    name={item}
                    checked={!!localChecked[category]?.[item]}
                    onChange={() => handleCheck(category, item)}
                    className="mt-1 accent-yellow-500 w-5 h-5"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        <div className="flex gap-4">
          <input
            type="submit"
            className={`px-4 py-3 text-2xl font-semibold text-stone-800 rounded-[0.5rem] ${
              isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-amber-300 hover:bg-amber-400'
            }`}
            value={isLoading ? "Saving..." : "Save Checklist"}
            disabled={isLoading}
          />
          {session?.user && (
            <button
              type="button"
              onClick={() => router.push("/history")}
              className="px-4 py-3 text-2xl font-semibold text-stone-800 bg-stone-200 hover:bg-stone-300 rounded-[0.5rem] transition-colors"
            >
              View History
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default Home;
