import { useEffect, useMemo, useRef, useState } from "react";
import { FlatList, KeyboardAvoidingView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AddTodo, TodoItem, TodoSearchBar } from "../components";
import { loadTodos, removeTodo, toggleTodo } from "../store/todo-store";
import { Todo } from "../types";

export default function Index() {
   const [search, setSearch] = useState<string>("");
   const [todos, setTodos] = useState<Todo[]>([]);
   const searchRef = useRef<TextInput>(null);

   const actualTodos = useMemo(
      () => todos.filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase())),
      [search, todos],
   );

   useEffect(() => {
      (async () => {
         const todos = await loadTodos();
         setTodos(todos);
      })();
   }, []);

   const clearSearch = () => {
      setSearch("");
      searchRef.current?.blur();
   };

   const handleDelete = async (id: string) => {
      await removeTodo(id);
      setTodos((prev) => {
         return prev.filter((todo) => todo.id !== id);
      });
   };

   const handleComplete = async (id: string) => {
      await toggleTodo(id);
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
               className="flex-1 mt-8 mb-4"
               keyboardShouldPersistTaps="handled"
               ListEmptyComponent={
                  <View className="flex-1 items-center justify-center">
                     <Text className="text-lg font-medium text-zinc-500">No todos. Add one below.</Text>
                  </View>
               }
            />
         </View>

         <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={25}>
            <AddTodo onAddTodo={setTodos} />
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}
