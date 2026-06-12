import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TodoItem } from "../components/TodoItem";
import { todos as initialTodos } from "../data";
import { Todo } from "../types";

export default function Index() {
   const [search, setSearch] = useState("");
   const [todos, setTodos] = useState<Todo[]>(initialTodos);
   const searchRef = useRef<TextInput>(null);

   const actualTodos = todos.filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase()));

   const clearSearch = () => {
      setSearch("");
      searchRef.current?.blur();
   };

   const handleDelete = (id: string) => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
   };

   const handleComplete = (id: string) => {
      setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
   };

   return (
      <SafeAreaView className="m-4">
         <Text className="mb-3 text-2xl font-bold tracking-tight text-zinc-900">Todo Manager</Text>

         <View className="flex-row items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
            <View className="h-9 w-9 items-center justify-center rounded-full bg-zinc-100">
               <Ionicons name="search" size={18} color="#52525b" />
            </View>
            <TextInput
               className="flex-1 text-base text-zinc-900"
               placeholder="Search todos..."
               placeholderTextColor="#71717a"
               value={search}
               onChangeText={setSearch}
               clearButtonMode="while-editing"
               ref={searchRef}
            />
            {search.length > 0 ? (
               <Pressable
                  onPress={clearSearch}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  className="h-9 w-9 items-center justify-center rounded-full bg-zinc-100">
                  <Ionicons name="close" size={18} color="#52525b" />
               </Pressable>
            ) : null}
         </View>

         <FlatList
            data={actualTodos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <TodoItem item={item} onDelete={handleDelete} onComplete={handleComplete} />}
            className="mt-4"
         />
      </SafeAreaView>
   );
}
