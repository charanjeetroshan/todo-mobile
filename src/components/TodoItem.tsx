import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { Text, View } from "react-native";
import Swipeable, { SwipeableMethods } from "react-native-gesture-handler/ReanimatedSwipeable";
import { Todo } from "../types";
import { ConfirmDialog } from "./ConfirmDialog";

type Props = {
   item: Todo;
   onDelete: (id: string) => void;
   onComplete: (id: string) => void;
};

export function TodoItem({ item, onDelete, onComplete }: Props) {
   const [visible, setVisible] = useState<boolean>(false);
   const swipeableRef = useRef<SwipeableMethods | null>(null);

   const statusLabel = item.completed ? "Done" : "Active";

   const handleSwipeOpen = (direction: "left" | "right") => {
      if (direction === "left") {
         setVisible(true);
      }
   };

   const renderRightActions = () => (
      <View className="ml-2 mt-2">
         <Ionicons name="trash" size={22} className="p-3 rounded-md bg-rose-600" color="white" />
      </View>
   );

   const handleConfirmDelete = () => {
      setVisible(false);
      onDelete(item.id);
   };

   const handleCancelDelete = () => {
      setVisible(false);
      swipeableRef.current?.close();
   };

   return (
      <>
         <Swipeable
            ref={swipeableRef}
            dragOffsetFromRightEdge={40}
            renderRightActions={renderRightActions}
            onSwipeableOpen={handleSwipeOpen}>
            <View className="mb-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
               <View className="flex-row items-center justify-between gap-3">
                  <View className="flex-1 flex-row items-center gap-3">
                     <View
                        className={`h-9 w-9 items-center justify-center rounded-full ${item.completed ? "bg-emerald-100" : "bg-zinc-100"}`}
                        onTouchEnd={() => onComplete(item.id)}>
                        <Ionicons
                           name={item.completed ? "checkmark" : "ellipse-outline"}
                           size={18}
                           color={item.completed ? "#059669" : "#52525b"}
                        />
                     </View>

                     <View className="flex-1" onTouchEnd={() => onComplete(item.id)}>
                        <Text
                           className={`text-base font-semibold ${
                              item.completed ? "text-zinc-400 line-through" : "text-zinc-900"
                           }`}
                           numberOfLines={2}>
                           {item.title}
                        </Text>
                        <Text className="mt-1 text-xs text-zinc-500">
                           {item.completed ? "Completed" : "In progress"}
                        </Text>
                     </View>
                  </View>

                  <View className="flex-row items-center gap-6">
                     <View className={`rounded-full px-3 py-1 ${item.completed ? "bg-emerald-50" : "bg-amber-50"}`}>
                        <Text
                           className={`text-xs font-semibold ${item.completed ? "text-emerald-700" : "text-amber-700"}`}>
                           {statusLabel}
                        </Text>
                     </View>
                  </View>
               </View>
            </View>
         </Swipeable>

         <ConfirmDialog
            visible={visible}
            title="Delete this task?"
            description="This action will permanently remove the todo from your list."
            confirmLabel="Delete"
            cancelLabel="Keep"
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
         />
      </>
   );
}
