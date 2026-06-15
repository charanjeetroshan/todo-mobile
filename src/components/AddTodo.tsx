import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { Pressable, TextInput, TouchableOpacity, View } from "react-native";
import { addTodo } from "../store/todo-store";
import { Todo } from "../types";

type Props = {
   onAddTodo: React.Dispatch<React.SetStateAction<Todo[]>>;
};

export function AddTodo({ onAddTodo }: Props) {
   const [todo, setTodo] = useState<string>("");
   const ref = useRef<TextInput>(null);

   const handleAddTodo = () => {
      if (todo.trim() === "") {
         return;
      }

      onAddTodo((prev) => {
         const todos = [...prev];
         const newTodo: Todo = {
            id: Date.now().toString(),
            completed: false,
            title: todo,
         };
         todos.unshift(newTodo);
         addTodo(newTodo);
         return todos;
      });

      ref.current?.blur();
      setTodo("");
   };

   return (
      <View className="flex-row items-center gap-2">
         <View className="flex-row flex-1 items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-1 shadow-sm">
            <TextInput
               className="flex-1 text-base text-zinc-900"
               placeholder="Add todo..."
               placeholderTextColor="#71717a"
               value={todo}
               onChangeText={setTodo}
               clearButtonMode="while-editing"
               ref={ref}
            />
            {todo.length > 0 && (
               <Pressable
                  onPress={() => setTodo("")}
                  accessibilityRole="button"
                  accessibilityLabel="Clear todo"
                  className="h-9 w-9 items-center justify-center rounded-full bg-zinc-100">
                  <Ionicons name="close" size={18} color="#52525b" />
               </Pressable>
            )}
         </View>
         <TouchableOpacity
            onPress={handleAddTodo}
            accessibilityRole="button"
            accessibilityLabel="Add todo"
            className="size-[3.4rem] items-center justify-center rounded-md bg-blue-600">
            <Ionicons name="add" size={18} color="#ffffff" />
         </TouchableOpacity>
      </View>
   );
}
