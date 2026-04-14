import {
    EDUCATION_LEVELS,
    JOB_FIELDS,
    SRI_LANKA_DISTRICTS
} from "@/constants/Data";
import { getGeminiResponse } from "@/services/gemini";
import { Picker } from "@react-native-picker/picker";
import { Sparkles } from "lucide-react-native";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function SearchScreen() {
  const [field, setField] = useState("Software Engineering");
  const [level, setLevel] = useState("Intern");
  const [edu, setEdu] = useState("Undergraduate");
  const [exp, setExp] = useState("");
  const [gpa, setGpa] = useState("");
  const [otherInfo, setOtherInfo] = useState("");
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");

  const toggleDistrict = (district: string) => {
    if (selectedDistricts.includes(district)) {
      setSelectedDistricts(selectedDistricts.filter((d) => d !== district));
    } else if (selectedDistricts.length < 3) {
      setSelectedDistricts([...selectedDistricts, district]);
    } else {
      Alert.alert("Limit Reached", "You can select up to 3 districts.");
    }
  };

  const handleAISearch = async () => {
    setLoading(true);
    const prompt = `Act as a career assistant. I am looking for ${level} roles in ${field}. 
    My education: ${edu}, GPA: ${gpa || "N/A"}, Experience: ${exp} years. 
    Preferred Districts: ${selectedDistricts.join(", ")}. 
    Other details: ${otherInfo}.
    Please find actual vacancy types currently available in Sri Lanka for this profile. 
    List 3 specific job types and provide a professional 2-line cover letter template for the best match.`;

    const response = await getGeminiResponse(prompt);
    setAiResponse(response);
    setLoading(false);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <Text style={styles.title}>AI Job Search</Text>

      {/* Field & Level */}
      <View style={styles.row}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={styles.label}>Field</Text>
          <View style={styles.pickerWrapper}>
            <Picker selectedValue={field} onValueChange={setField}>
              {JOB_FIELDS.map((f) => (
                <Picker.Item key={f} label={f} value={f} />
              ))}
            </Picker>
          </View>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Level</Text>
          <View style={styles.pickerWrapper}>
            <Picker selectedValue={level} onValueChange={setLevel}>
              <Picker.Item label="Intern" value="Intern" />
              <Picker.Item label="Associate" value="Associate" />
              <Picker.Item label="Senior" value="Senior" />
            </Picker>
          </View>
        </View>
      </View>

      {/* Education & GPA */}
      <Text style={styles.label}>Education Level</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={edu} onValueChange={setEdu}>
          {EDUCATION_LEVELS.map((e) => (
            <Picker.Item key={e} label={e} value={e} />
          ))}
        </Picker>
      </View>

      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 10 }]}
          placeholder="Exp (Years)"
          keyboardType="numeric"
          value={exp}
          onChangeText={setExp}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="GPA (Optional)"
          keyboardType="numeric"
          value={gpa}
          onChangeText={setGpa}
        />
      </View>

      {/* District Selection Chips */}
      <Text style={styles.label}>Select Districts (Max 3)</Text>
      <View style={styles.chipContainer}>
        {SRI_LANKA_DISTRICTS.map((d) => (
          <TouchableOpacity
            key={d}
            style={[
              styles.chip,
              selectedDistricts.includes(d) && styles.chipActive,
            ]}
            onPress={() => toggleDistrict(d)}
          >
            <Text
              style={[
                styles.chipText,
                selectedDistricts.includes(d) && styles.chipTextActive,
              ]}
            >
              {d}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Other details (e.g. Skills, specific interests...)"
        multiline
        value={otherInfo}
        onChangeText={setOtherInfo}
      />

      <TouchableOpacity
        style={styles.searchButton}
        onPress={handleAISearch}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <>
            <Sparkles size={20} color="#fff" />
            <Text style={styles.buttonText}> Consult Gemini AI</Text>
          </>
        )}
      </TouchableOpacity>

      {/* AI Results Area */}
      {aiResponse ? (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>AI Recommendations:</Text>
          <Text style={styles.resultText}>{aiResponse}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000033",
    marginBottom: 20,
    marginTop: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000033",
    marginBottom: 5,
    marginTop: 10,
  },
  row: { flexDirection: "row", marginBottom: 10 },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 10,
    overflow: "hidden",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  chipContainer: { flexDirection: "row", flexWrap: "wrap", marginBottom: 15 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#000033",
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: { backgroundColor: "#000033" },
  chipText: { color: "#000033", fontSize: 12 },
  chipTextActive: { color: "#fff" },
  searchButton: {
    backgroundColor: "#000033",
    padding: 18,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  resultBox: {
    marginTop: 25,
    padding: 15,
    backgroundColor: "#f0f4f8",
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: "#000033",
  },
  resultTitle: { fontWeight: "bold", color: "#000033", marginBottom: 10 },
  resultText: { color: "#333", lineHeight: 20 },
});
