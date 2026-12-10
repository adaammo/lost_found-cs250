"use client";

// DO NOT REMOVE. map styling does not work without this import
import "leaflet/dist/leaflet.css";

import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { Item, ItemCreate, ItemsProfileReturn, UserDatabaseProfile } from "../lib/types";
import MapPinControl from "./MapControlPin";
import { customMarker } from "../lib/constants";

import {
  ArrowLeft,
  CalendarDays,
  EllipsisVertical,
  Mail,
  MapPin,
  X,
} from "lucide-react";

import { Dispatch, SetStateAction, useState, useTransition } from "react";
import { AnimatePresence, easeInOut, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  insertItemReport,
  // TODO #122 Feature
  deleteItemReport
} from "../lib/fastapiClient";


// This is the lat,lng from google of the center of sdsu
const SDSU_CENTER: [number, number] = [32.7757, -117.0719];

type CampusMapProps = {
  items: Item[];
  profiles: Record<string, ItemsProfileReturn>;
  user: UserDatabaseProfile | null
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  isItemModalOpen: boolean;
  setIsItemModalOpen: Dispatch<SetStateAction<boolean>>;
  selectedItem: Item | null;
  setSelectedItem: Dispatch<SetStateAction<Item | null>>;
};

export default function CampusMap({
  items,
  user,
  isModalOpen,
  setIsModalOpen,
  isItemModalOpen,
  setIsItemModalOpen,
  profiles,
  selectedItem,
  setSelectedItem,
}: CampusMapProps) {
  const [filter, setFilter] = useState<"all" | "lost" | "found">("all");
  const router = useRouter();
  // useTransition is used to display loading when api stuff is happening
  const [isPending, startTransition] = useTransition();
  // This is the form data for creating a new item report
  const [itemFormData, setItemFormData] = useState<ItemCreate>({
    item_name: "",
    item_description: "",
    longitude: SDSU_CENTER[1],
    latitude: SDSU_CENTER[0],
  });

  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);
  // Filter the items shown in Recent Items
  const filteredItems = items.filter((item) => {
    if (filter === "all") {
      return true;
    }

    return item.item_type === filter;
  });
  // <Group 4 Edit: Javier Rivera> (Github issue #87 solution)
  // Setting a variable that will lay the area limits of the longitude and latitude parameters for map pin selection
  // Latitude & Longitude Values were given by Ai, after i uploading a screenshot cutting out SDSU area on Google Maps; that I preferred for the selection range of the SDSU area 
  const SDSUArea = 
    itemFormData.latitude >= 32.765 &&
    itemFormData.latitude <= 32.785 &&
    itemFormData.longitude >= -117.085 &&
    itemFormData.longitude <= -117.055;
  //</Edit>

  // Open selected item inside the SAME right-side panel
  const openItemDetails = (item: Item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  // Go from Item Details back to Recent Items
  const backToItems = () => {
    setSelectedItem(null);
  };

  // Close the entire right-side panel
  const closePanel = () => {
    setSelectedItem(null);
    setIsModalOpen(false);
  };

  return (
    <div className="h-full w-full relative rounded-md">
      {/* ====================== MAP ====================== */}

      <MapContainer
        center={SDSU_CENTER}
        zoom={16}
        scrollWheelZoom={true}
        className="h-full w-full rounded-md"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Clicking a marker directly opens Item Details */}
        {items.map((item) => (
          <Marker
            key={item.id}
            // LEAFLET IS lat,lng
            position={[item.latitude, item.longitude]}
            icon={customMarker(item)}
            eventHandlers={{
              click: () => {
                openItemDetails(item);
              },
            }}
          />
        ))}

        {/* Clicking on the map sets the position for the new item report */}
        <MapPinControl
          onPositionSelect={(selectedPosition) => {
            setItemFormData({
              ...itemFormData,
              latitude: selectedPosition.lat,
              longitude: selectedPosition.lng,
            });
          }}
        />
      </MapContainer>

      {/* ================= CREATE ITEM REPORT ================= */}
      {user && (
        <AnimatePresence>
          {isItemModalOpen ? (
            <motion.div
              key="item-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: easeInOut }}
              className="absolute bottom-4 left-4 z-[1000] max-h-[calc(100%-2rem)] w-[400px] shadow-xl bg-(--bg-secondary) overflow-y-auto flex flex-col gap-4 p-4"
            >
              {/* ================= FORM HEADER ================= */}
              <div className="w-full">
                <h2 className="font-black tracking-wide text-xl">
                  Create Item Report
                </h2>
              </div>

              {/* ================= FORM INPUTS ================= */}
              <div className="flex flex-col gap-1">
                <label htmlFor="item-name" className="font-semibold">
                  Item name:
                </label>

                <input
                  type="text"
                  id="item-name"
                  maxLength={20}
                  value={itemFormData.item_name}
                  onChange={(e) => setItemFormData({ ...itemFormData, item_name: e.target.value })}
                  className="bg-white text-black border border--(border) rounded-md p-2"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="item-description" className="font-semibold">
                  Item description:
                </label>
                <textarea
                  id="item-description"
                  maxLength={500}
                  value={itemFormData.item_description}
                  onChange={(e) => setItemFormData({ ...itemFormData, item_description: e.target.value })}
                  className="bg-white text-black border border--(border) rounded-md p-2"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="latitude" className="font-semibold">
                  Latitude:
                </label>
                <input
                  type="number"
                  id="latitude"
                  value={itemFormData.latitude.toFixed(5)}
                  readOnly
                  className="bg-white text-black border border--(border) rounded-md p-2"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="longitude" className="font-semibold">
                  Longitude:
                </label>
                <input
                  type="number"
                  id="longitude"
                  value={itemFormData.longitude.toFixed(5)}
                  readOnly
                  className="bg-white text-black border border--(border) rounded-md p-2"
                />
              </div>

              {/* CLOSE, SUBMIT BUTTON */}
              <div className="flex w-full items-center justify-between mt-4">
                <button
                  type="button"
                  onClick={() => setIsItemModalOpen(!isItemModalOpen)}
                  className="cursor-pointer rounded-md border border-(--border) bg-(--btn-secondary) px-4 py-2 text-(--text-primary) hover:bg-(--btn-secondary-hover)"
                  aria-label="Close Item Report Modal"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    startTransition(async () => {
                      // error else
                      // <Group 4 Edit: Javier Rivera> (Github issue #83 solution)
                      // GitHub Issue: No error message displayed when submitting a lost-item report with an empty item name #83
                      // I think the errors should be checked first before trying to submit The report form
                      // Checking if the item name is blank, and this is also including if it's just spaces too
                      if (!itemFormData.item_name.trim()) {
                        // Throwing a pop up for the user, to notify them of the invalidation regarding the item name
                        alert("Please enter an item name.");
                        return;
                      }
                      // </Edit>

                      // <Group 4 Edit: Javier Rivera> (Github issue #87 solution)
                      // This should catch inappropriate inputs that are selected on the map from the user, such as if a user were to select a location in Africa or somewhere else in the world, when this apps purpose is for lost property reports only in the SDSU area
                      if (!SDSUArea) {
                        alert("Please select a location within the SDSU area only!");
                        return;
                      }
                      // </Edit>

                      // Data submission area
                      const data = await insertItemReport(itemFormData)
                      if (data.ok) {
                        setIsItemModalOpen(false);
                        window.location.reload();
                        return router.refresh()
                      }
                      else {
                        alert(data.error);
                      }
                    })
                  }}
                  type="submit"
                  disabled={isPending}
                  className="bg-(--btn-primary) text-white rounded-md p-2 w-fit self-center hover:bg-(--btn-primary-hover) transition-colors"
                  aria-label="Submit Item Report"
                >
                  {isPending ? <span className = "loading loading-bars loading-md"/> : "Submit Report"}
                </button>
              </div>
            </motion.div>
          ) : (

            /* ================= OPEN CREATE ITEM REPORT BUTTON ================= */

            <motion.button
              key="open-item-modal"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: easeInOut }}
              onClick={() => setIsItemModalOpen(true)}
              className="bg-(--btn-primary) absolute bottom-4 left-4 z-[1000] px-2 py-2 border border-(--border) rounded-md hover:bg-(--btn-primary-hover) transition-colors"
            >
              Create Item Report
            </motion.button>
          )}
        </AnimatePresence>
      )}

      {/* ================= RIGHT SIDE PANEL ================= */}

      <AnimatePresence>
        {isModalOpen ? (
          <motion.div
            key="right-panel"
            onClick={(e) => e.stopPropagation()}
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: 20,
            }}
            transition={{
              duration: 0.25,
              ease: easeInOut,
            }}
            className="
              absolute
              z-1000
              top-4
              bottom-4
              right-4
              w-[36%]
              min-w-[380px]
              max-w-[520px]
              bg-(--bg-secondary)
              rounded-md
              shadow-xl
              overflow-hidden
              flex
              flex-col
            "
          >
            {/* ================================================= */}
            {/* VIEW 1: RECENT ITEMS                               */}
            {/* ================================================= */}

            {!selectedItem && (
              <>
                {/* HEADER */}
                <div className="flex items-center justify-between p-4">
                  <h2 className="font-black tracking-wide text-xl">
                    Recent Items
                  </h2>

                  <button
                    onClick={closePanel}
                    className="
                      bg-(--btn-secondary)
                      border
                      border-(--border)
                      rounded-md
                      p-2
                      cursor-pointer
                      hover:bg-(--btn-secondary-hover)
                    "
                  >
                    <X size={16} strokeWidth={4} />
                  </button>
                </div>

                {/* FILTER BUTTONS */}
                <div className="flex gap-2 px-4 pb-4">
                  {["All", "Lost", "Found"].map((f) => (
                    <button
                      key={f}
                      onClick={() =>
                        setFilter(
                          f.toLowerCase() as
                          | "all"
                          | "lost"
                          | "found"
                        )
                      }
                      className={`
                        rounded-xl
                        px-3
                        py-1
                        cursor-pointer
                        ${filter === f.toLowerCase()
                          ? "bg-(--btn-primary)"
                          : "bg-(--btn-secondary)"
                        }
                      `}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                {/* RECENT ITEM LIST */}
                <div className="flex flex-col gap-2 overflow-y-auto px-4 pb-4">
                  {filteredItems.map((item) => {
                    const date = new Date(
                      item.created_at
                    ).toLocaleDateString();

                    return (
                      <button
                        key={item.id}
                        onClick={() => openItemDetails(item)}
                        className="
                          flex
                          items-center
                          justify-between
                          gap-4
                          w-full
                          p-3
                          rounded-md
                          text-left
                          cursor-pointer
                          hover:bg-(--bg-tertiary)
                          transition
                        "
                      >
                        {/* NO ITEM IMAGE */}
                        <div className="flex flex-col gap-1">
                          <p className="font-semibold text-sm">
                            {item.item_name}
                          </p>

                          <p className="text-blue-400 text-xs">
                            Posted on {date}
                          </p>
                        </div>

                        {/* ITEM STATUS */}
                        <span
                          className={`
                            px-2
                            py-2
                            rounded-md
                            text-xs
                            font-bold
                            ${item.resolved
                              ? "bg-green-600"
                              : "bg-(--btn-primary)"
                            }
                          `}
                        >
                          {item.resolved
                            ? "RESOLVED"
                            : item.item_type.toUpperCase()}
                        </span>
                      </button>
                    );
                  })}

                  {filteredItems.length === 0 && (
                    <div className="flex items-center justify-center p-8">
                      <p className="text-sm text-gray-400">
                        No items found.
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ================================================= */}
            {/* VIEW 2: SELECTED ITEM DETAILS                      */}
            {/* ================================================= */}

            {selectedItem && (
              <div className="flex flex-col h-full overflow-y-auto">
                {/* DETAILS HEADER */}
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    p-4
                    border-b
                    border-(--border)
                  "
                >
                  <div className="flex items-center gap-3">
                    {/* BACK BUTTON */}
                    <button
                      onClick={backToItems}
                      className="
                        bg-(--btn-secondary)
                        border
                        border-(--border)
                        rounded-md
                        p-2
                        cursor-pointer
                        hover:bg-(--btn-secondary-hover)
                      "
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <h2 className="font-black text-xl">
                      Item Details
                    </h2>
                  </div>

                  {/* CLOSE BUTTON */}
                  <button
                    onClick={closePanel}
                    className="
                      bg-(--btn-secondary)
                      border
                      border-(--border)
                      rounded-md
                      p-2
                      cursor-pointer
                      hover:bg-(--btn-secondary-hover)
                    "
                  >
                    <X size={17} />
                  </button>
                </div>

                {/* DETAILS CONTENT */}
                <div className="flex flex-col gap-6 p-5">
                  {/* ========================================== */}
                  {/* USER INFORMATION SKELETON                  */}
                  {/* ========================================== */}

                  <div>
                    <p
                      className="
                        text-xs
                        font-bold
                        uppercase
                        tracking-wide
                        text-gray-400
                        mb-2
                      "
                    >
                      Posted By
                    </p>

                    <div
                      className="
                        bg-(--bg-tertiary)
                        border
                        border-(--border)
                        rounded-lg
                        p-4
                      "
                    >
                      {/* USER */}
                      <div className="flex items-center gap-3">
                        {/* This is ONLY the user's profile picture */}
                        <Image
                          src="/blank_pfp.png"
                          alt="Default User Profile"
                          width={52}
                          height={52}
                          className="
                            h-[52px]
                            w-[52px]
                            rounded-full
                            object-cover
                            border
                            border-(--border)
                          "
                        />

                        <div>
                          <p className="font-bold">
                            {profiles[selectedItem.owner_id].username}
                          </p>
                        </div>
                      </div>

                      {/* CONTACT INFORMATION */}
                      <div
                        className=" flex flex-col mt-4 pt-3 border-t border-(--border)">
                        <p className="font-bold">
                          Contact Information
                        </p>
                        <p className="flex gap-1 items-center font-semibold text-sm">
                          <Mail
                            size={16}
                            className="text-(--accent)"
                          />
                          {profiles[selectedItem.owner_id].email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ========================================== */}
                  {/* ITEM NAME                                  */}
                  {/* ========================================== */}

                  <div>
                    <p
                      className="
                        text-xs
                        font-bold
                        uppercase
                        tracking-wide
                        text-gray-400
                        mb-1
                      "
                    >
                      Item
                    </p>

                    <h3 className="text-2xl font-black">
                      {selectedItem.item_name}
                    </h3>
                  </div>

                  {/* ========================================== */}
                  {/* STATUS + DATE                              */}
                  {/* ========================================== */}

                  <div className="flex items-center justify-between">
                    <span
                      className={`
                        rounded-md
                        px-3
                        py-1
                        text-xs
                        font-bold
                        ${selectedItem.resolved
                          ? "bg-green-600"
                          : "bg-(--btn-primary)"
                        }
                      `}
                    >
                      {selectedItem.resolved
                        ? "RESOLVED"
                        : selectedItem.item_type.toUpperCase()}
                    </span>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <CalendarDays size={15} />

                      {new Date(
                        selectedItem.created_at
                      ).toLocaleDateString()}
                    </div>
                  </div>

                  {/* ========================================== */}
                  {/* DESCRIPTION                                */}
                  {/* ========================================== */}

                  <div>
                    <p
                      className="
                        text-xs
                        font-bold
                        uppercase
                        tracking-wide
                        text-gray-400
                        mb-2
                      "
                    >
                      Description
                    </p>

                    <p className="text-sm leading-6">
                      {selectedItem.item_description ||
                        "No description was provided for this item."}
                    </p>
                  </div>

                  {/* ========================================== */}
                  {/* LOCATION                                   */}
                  {/* ========================================== */}

                  <div>
                    <p
                      className="
                        text-xs
                        font-bold
                        uppercase
                        tracking-wide
                        text-gray-400
                        mb-2
                      "
                    >
                      Location
                    </p>

                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        bg-(--bg-tertiary)
                        rounded-md
                        p-3
                      "
                    >
                      <MapPin size={17} />

                      <p className="text-sm">
                        {selectedItem.latitude.toFixed(5)},{" "}
                        {selectedItem.longitude.toFixed(5)}
                      </p>
                    </div>

                  {/* <Group 4 Edit: Javier Rivera> (Github issue/TODO #122 Feature implementation) */}
                  {/* Removal button for reports */}
                  {user && selectedItem.owner_id === user.user_id && (
                    <button
                      onClick={async () => {
                        /* This console log and alert call are only for debugging purposes and will be removed or disabled after back end method is made */
                        // console.log("Owner:",selectedItem.owner_id,"User:",user,"User_ID:",user?.user_id)
                        // alert("Report removal functionality will be connected in the next implementation step.");

                        // Final implementation
                        const confirmed = window.confirm(
                          "Are you sure you want to remove this report?"
                        );

                        if (!confirmed) {
                          return;
                        }

                        const result = await deleteItemReport(
                          selectedItem.id
                        );

                        if (!result.ok) {
                          alert(result.error);
                          return;
                        }

                        alert("Report removed successfully.");

                        window.location.reload();
                      }}
                      className="
                      w-full 
                      bg-yellow-600 
                      rounded-md 
                      py-3 
                      font-bold 
                      cursor-pointer 
                      hover:opacity-90 
                      "
                    >
                      Remove Report
                    </button>
                  )}

                  </div>

                  {/* ========================================== */}
                  {/* BACK TO ITEMS                              */}
                  {/* ========================================== */}

                  <button
                    onClick={backToItems}
                    className="
                      w-full
                      bg-(--btn-primary)
                      rounded-md
                      py-3
                      font-bold
                      cursor-pointer
                      hover:opacity-90
                    "
                  >
                    Back to Items
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          /* ================= THREE DOT BUTTON ================= */

          <motion.button
            key="open-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.25,
              ease: easeInOut,
            }}
            onClick={() => {
              setSelectedItem(null);
              setIsModalOpen(true);
            }}
            className="
              bg-(--btn-primary)
              absolute
              z-1000
              right-4
              top-4
              px-2
              py-2
              border
              border-(--border)
              rounded-md
              cursor-pointer
            "
          >
            <EllipsisVertical
              size={15}
              strokeWidth={4}
            />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );


}