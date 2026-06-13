import { useMemo, useRef, useState } from "react";
import { FlatList, KeyboardAvoidingView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AddTodo, TodoItem, TodoSearchBar } from "../components";
import { todos as initialTodos } from "../data";
import { Todo } from "../types";

export default function Index() {
   const [search, setSearch] = useState<string>("");
   const [todos, setTodos] = useState<Todo[]>(initialTodos);
   const searchRef = useRef<TextInput>(null);

   const actualTodos = useMemo(
      () => todos.filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase())),
      [search, todos],
   );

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
      <SafeAreaView className="m-4 flex-1">
         <View className="flex-1">
            <Text className="mb-3 text-2xl font-bold tracking-tight text-zinc-900">Todo Manager</Text>

            <TodoSearchBar search={search} onSearch={setSearch} onClear={clearSearch} ref={searchRef} />

            <FlatList
               data={actualTodos}
               keyExtractor={(item) => item.id}
               renderItem={({ item }) => <TodoItem item={item} onDelete={handleDelete} onComplete={handleComplete} />}
               className="mt-8 mb-4"
               keyboardShouldPersistTaps="handled"
            />
         </View>

         <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={25}>
            <AddTodo onAddTodo={setTodos} />
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}
