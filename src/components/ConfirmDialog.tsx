import { Modal, Pressable, Text, View } from "react-native";

type ConfirmDialogProps = {
   visible: boolean;
   title: string;
   description: string;
   confirmLabel?: string;
   cancelLabel?: string;
   onConfirm: () => void;
   onCancel: () => void;
};

export function ConfirmDialog({
   visible,
   title,
   description,
   confirmLabel = "Delete",
   cancelLabel = "Cancel",
   onConfirm,
   onCancel,
}: ConfirmDialogProps) {
   return (
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
         <View className="flex-1 items-center justify-center bg-black/45 px-6">
            <View className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
               <Text className="text-xl font-bold text-zinc-900">{title}</Text>
               <Text className="mt-2 text-sm leading-5 text-zinc-600">{description}</Text>

               <View className="mt-5 flex-row items-center justify-end gap-3">
                  <Pressable
                     onPress={onCancel}
                     className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2"
                     accessibilityRole="button"
                     accessibilityLabel={cancelLabel}>
                     <Text className="text-sm font-semibold text-zinc-700">{cancelLabel}</Text>
                  </Pressable>

                  <Pressable
                     onPress={onConfirm}
                     className="rounded-full bg-rose-600 px-4 py-2"
                     accessibilityRole="button"
                     accessibilityLabel={confirmLabel}>
                     <Text className="text-sm font-semibold text-white">{confirmLabel}</Text>
                  </Pressable>
               </View>
            </View>
         </View>
      </Modal>
   );
}
