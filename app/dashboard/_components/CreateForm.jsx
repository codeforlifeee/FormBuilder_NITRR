"use client";
import React, { useState } from "react";
import { useUser } from "@clerk/nextjs";
import moment from "moment";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AiChatSession } from "@/app/configs/AiModals";
import { db } from "@/app/configs";
import { jsonForms } from "@/app/configs/schema";
import { useRouter } from "next/navigation"; // Correct import for app dir
import { Loader2 } from "lucide-react";

const PROMPT = `
You are an AI form generator trained to create registration forms for college club and committee recruitments.

Given the description below, return a structured JSON object with:
- form_title
- form_subheading
- form_fields (array of fields)
Each field should have: name, label, placeholder, type, required, and options (if select/radio).

Return only the JSON object — no explanation text.
`;

function CreateForm() {
  const [openDialog, setOpenDialog] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const router = useRouter(); // works now

  const onCreateForm = async () => {
    try {
      setLoading(true);
      console.log("User input:", userInput);

      // AI Response
      const result = await AiChatSession.sendMessage("Description: " + userInput + PROMPT);
      console.log("Full AI result:", result);

      const text = await result.response.text();
      console.log("AI response text:", text);

      if (text) {
        // Insert into database
        const resp = await db.insert(jsonForms).values({
          jsonform: text,
          createdBy: user?.primaryEmailAddress?.emailAddress,
          createdAt: moment().format("DD/MM/YYYY"),
        }).returning({ id: jsonForms.id });

        console.log("✅ New Form Created, ID:", resp[0].id);

        if(resp[0].id){
            // Correct dynamic routing
            router.push('/edit-form/' + resp[0].id);
        }
      }
    } catch (error) {
      console.error("❌ Error while creating form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={() => setOpenDialog(true)}>+ Create Form</Button>
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Form</DialogTitle>
            <DialogDescription>
              <Textarea
                className="my-2"
                onChange={(event) => setUserInput(event.target.value)}
                placeholder="Write a description of your form"
                aria-label="Form Description"
              />
              <div className="flex gap-2 my-3 justify-end">
                <Button variant="destructive" onClick={() => setOpenDialog(false)}>
                  Cancel
                </Button>
                <Button disabled={loading} onClick={onCreateForm}>
                  {loading ? <Loader2 className='animate-spin'/> : "Create"}
                </Button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CreateForm;
