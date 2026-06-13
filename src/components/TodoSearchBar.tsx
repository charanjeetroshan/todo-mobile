import { Ionicons } from "@expo/vector-icons";
import { forwardRef } from "react";
import { Pressable, TextInput, View } from "react-native";

type Props = {
   search: string;
   onSearch: (text: string) => void;
   onClear: () => void;
};

export const TodoSearchBar = forwardRef<TextInput, Props>(({ search, onSearch, onClear }, ref) => {
   return (
      <View className="flex-row items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
         <View className="h-9 w-9 items-center justify-center rounded-full bg-zinc-100">
            <Ionicons name="search" size={18} color="#52525b" />
         </View>
         <TextInput
            className="flex-1 text-base text-zinc-900"
            placeholder="Search todos..."
            placeholderTextColor="#71717a"
            value={search}
            onChangeText={onSearch}
            clearButtonMode="while-editing"
            ref={ref}
         />
         {search.length > 0 ? (
            <Pressable
               onPress={onClear}
               accessibilityRole="button"
               accessibilityLabel="Clear search"
               className="h-9 w-9 items-center justify-center rounded-full bg-zinc-100">
               <Ionicons name="close" size={18} color="#52525b" />
            </Pressable>
         ) : null}
      </View>
   );
});
