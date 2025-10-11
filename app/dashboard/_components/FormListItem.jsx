// app/dashboard/_components/FormListItem.jsx
"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Delete, Edit, Share, Eye } from "lucide-react";
import { RWebShare } from "react-web-share";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

/**
 * Props:
 * - formRecord: the DB row for the form (must include id, jsonform, createdBy, createdAt, etc)
 * - onDeleted (optional): callback() invoked after successful deletion (parent can refresh list)
 */
function FormListItem({ formRecord, jsonform, item, onDeleted }) {
  const router = useRouter();

  // Support multiple prop shapes
  const record = formRecord ?? item ?? null;
  const recordId = record?.id ?? null;

  // Resolve the raw JSON payload from either prop
  let raw = undefined;
  if (jsonform !== undefined) {
    raw = jsonform;
  } else if (record) {
    raw = record.jsonform ?? record.form_json ?? record.json;
  }

  // Parse safely
  let parsed = null;
  try {
    if (typeof raw === "string") parsed = JSON.parse(raw);
    else if (typeof raw === "object") parsed = raw;
  } catch (e) {
    console.error("Failed to parse form JSON:", e, raw);
  }

  const title = parsed?.form_title ?? "Untitled Form";
  const subheading = parsed?.form_subheading ?? "";

  const liveUrl = recordId ? `/nitrr-form/${recordId}` : "#";
  const editUrl = recordId ? `/edit-form/${recordId}` : "#";

  const handleDelete = async () => {
    if (!recordId) return;
    try {
      const res = await fetch(`/api/forms/${recordId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        console.error("Delete failed:", body);
        alert("Failed to delete form. See console for details.");
        return;
      }
      if (typeof onDeleted === "function") onDeleted(recordId);
      else router.refresh();
      alert("Form deleted successfully.");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete form. See console for details.");
    }
  };

  return (
    <div className="border shadow-sm rounded-lg p-4 mb-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          {subheading && <p className="text-sm text-gray-600">{subheading}</p>}
          {record && (
            <p className="mt-2 text-xs text-gray-500">
              Created by: {record.createdBy ?? "unknown"} • ID: {recordId ?? "—"}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Link href={liveUrl} target="_blank">
            <Button variant="ghost" className="flex items-center gap-2" disabled={!recordId}>
              <Eye size={16} /> Preview
            </Button>
          </Link>

          <Link href={editUrl}>
            <Button className="flex items-center gap-2" disabled={!recordId}>
              <Edit size={16} /> Edit
            </Button>
          </Link>

          <RWebShare
            data={{
              text: `Check out this form: ${title}`,
              url: typeof window !== "undefined" ? window.location.origin + liveUrl : liveUrl,
              title: title,
            }}
            onClick={() => {
              // Optionally show a toast or log
              console.log("Shared via web share");
            }}
          >
            <Button className="flex items-center gap-2" disabled={!recordId}>
              <Share size={16} /> Share
            </Button>
          </RWebShare>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="flex items-center gap-2" disabled={!recordId}>
                <Delete size={16} /> Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete form</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete <strong>{title}</strong>? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}

export default FormListItem;
