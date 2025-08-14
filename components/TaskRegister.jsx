import { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Button as PButton } from "react-native-paper";
import { useTaskContext } from "../contexts/TaskContext";
import { globalStyles } from "../styles/globalStyles";
import { useNavigation } from "@react-navigation/native";
import { format } from "date-fns"

export default function TaskRegister() {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const tasksContext = useTaskContext();
  const navigation = useNavigation();
  const today = new Date();
  const formatted = format(today, 'dd/MM/yyyy hh:mm');

  const onChangeTextHandler = (task) => {
    setTask(task);
  };

  const onChangeDescHandler = (description) => {
    setDescription(description);
  };


  const onPressHandler = () => {
    tasksContext.addTask({
      id: new Date().toISOString(),
      title: task,
      description: description,
      done: false,
      date: formatted
    });
    setTask("");
    setDescription("");
    console.log(task);
    navigation.navigate('TaskList');
  };


  return (
    <View style={styles.taskInputContainer}>
      <TextInput
        style={styles.taskInput}
        value={task}
        onChangeText={onChangeTextHandler}
        placeholder="Digite sua tarefa aqui"
      />
      <TextInput
        style={styles.taskInput}
        value={description}
        onChangeText={onChangeDescHandler}
        placeholder="Digite sua descrição aqui"
      />
      <View style={globalStyles.taskItemButtons}>
        <PButton icon="plus" mode="contained" onPress={onPressHandler}>
          Adicionar
        </PButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  taskInput: {
    borderWidth: 1,
    borderColor: "red",
    width: "30%",
    marginEnd: 8,
    padding: 8,
    borderRadius: 10,
  },
})