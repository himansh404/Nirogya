export const USER_PROGRAMS = [
  {
    id: 1,
    first_name: "Sarah",
    profilePic: "https://randomuser.me/api/portraits/men/74.jpg",
    fitness_goal: "Weight Loss",
    height: "5'6\"",
    weight: "165 lbs",
    age: 34,
    workout_days: 4,
    injuries: "Lower back pain",
    fitness_level: "Beginner",
    equipment_access: "Home gym",
    dietary_restrictions: "Lactose intolerant",
    workout_plan: {
      title: "Beginner Weight Loss Program",
      weekly_schedule: [
        { day: "Monday", focus: "Full Body Cardio", duration: "30 min" },
        { day: "Wednesday", focus: "Core & Lower Body", duration: "30 min" },
        { day: "Friday", focus: "HIIT Training", duration: "25 min" },
        { day: "Saturday", focus: "Active Recovery", duration: "40 min" },
      ],
      description:
        "This program focuses on building a consistent exercise habit with joint-friendly movements that protect your lower back. The mix of cardio and strength training supports weight loss while preserving muscle mass.",
    },
    diet_plan: {
      title: "Balanced Nutrition Plan (Lactose-Free)",
      daily_calories: "1,600 calories",
      macros: { protein: "30%", carbs: "40%", fats: "30%" },
      meal_examples: [
        { meal: "Breakfast", example: "Oatmeal with almond milk, berries, and chia seeds" },
        { meal: "Lunch", example: "Grilled chicken salad with olive oil dressing" },
        { meal: "Dinner", example: "Baked salmon with quinoa and roasted vegetables" },
        { meal: "Snacks", example: "Apple with almond butter, dairy-free yogurt with nuts" },
      ],
      description:
        "This meal plan avoids dairy products while providing balanced nutrition to support weight loss goals. Focus is on whole foods with adequate protein to preserve muscle during weight loss.",
    },
  },
  {
    id: 2,
    first_name: "Michael",
    profilePic: "https://randomuser.me/api/portraits/men/75.jpg",
    fitness_goal: "Muscle Gain",
    height: "5'10\"",
    weight: "170 lbs",
    age: 28,
    workout_days: 5,
    injuries: "None",
    fitness_level: "Intermediate",
    equipment_access: "Full gym",
    dietary_restrictions: "None",
    workout_plan: {
      title: "Hypertrophy-Focused Muscle Building",
      weekly_schedule: [
        { day: "Monday", focus: "Chest & Triceps", duration: "45 min" },
        { day: "Tuesday", focus: "Back & Biceps", duration: "45 min" },
        { day: "Wednesday", focus: "Recovery/Cardio", duration: "30 min" },
        { day: "Thursday", focus: "Shoulders & Abs", duration: "45 min" },
        { day: "Friday", focus: "Legs", duration: "50 min" },
      ],
      description:
        "This program implements a traditional body-part split with emphasis on progressive overload. Each muscle group is trained with moderate volume and adequate recovery to maximize muscle growth.",
    },
    diet_plan: {
      title: "Muscle Building Nutrition Plan",
      daily_calories: "2,800 calories",
      macros: { protein: "30%", carbs: "50%", fats: "20%" },
      meal_examples: [
        { meal: "Breakfast", example: "Protein oatmeal with banana and whey protein" },
        { meal: "Lunch", example: "Chicken, rice, and vegetables with olive oil" },
        { meal: "Dinner", example: "Steak with sweet potato and green vegetables" },
        { meal: "Snacks", example: "Protein shake with fruit, Greek yogurt with honey" },
      ],
      description:
        "This high-protein, calorie-surplus diet supports muscle growth while minimizing fat gain. Carbohydrates are timed around workouts for optimal performance and recovery.",
    },
  },
  {
    id: 3,
    first_name: "Elena",
    profilePic: "https://randomuser.me/api/portraits/men/76.jpg",
    fitness_goal: "General Fitness",
    height: "5'4\"",
    weight: "130 lbs",
    age: 45,
    workout_days: 3,
    injuries: "Knee pain",
    fitness_level: "Intermediate",
    equipment_access: "Bodyweight only",
    dietary_restrictions: "Vegetarian",
    workout_plan: {
      title: "Functional Fitness Program",
      weekly_schedule: [
        { day: "Monday", focus: "Bodyweight Strength", duration: "40 min" },
        { day: "Wednesday", focus: "Mobility & Balance", duration: "35 min" },
        { day: "Saturday", focus: "Cardio & Core", duration: "40 min" },
      ],
      description:
        "This program focuses on functional movement patterns that improve everyday performance while being gentle on the knees. Emphasis is on core strength, mobility, and cardiovascular health.",
    },
    diet_plan: {
      title: "Balanced Vegetarian Nutrition",
      daily_calories: "1,800 calories",
      macros: { protein: "25%", carbs: "50%", fats: "25%" },
      meal_examples: [
        { meal: "Breakfast", example: "Tofu scramble with vegetables and whole grain toast" },
        { meal: "Lunch", example: "Lentil soup with mixed green salad" },
        { meal: "Dinner", example: "Chickpea curry with brown rice and vegetables" },
        { meal: "Snacks", example: "Mixed nuts, hummus with vegetables, protein smoothie" },
      ],
      description:
        "This vegetarian meal plan ensures adequate protein intake from plant sources. It focuses on whole foods and supports your active lifestyle while accommodating knee issues with anti-inflammatory food choices.",
    },
  },
];




// export const generator = {
//   name: "nirogya",
//   globalPrompt: "",
//   nodes: [
//     {
//       name: "start",
//       type: "conversation", // literal type
//       isStart: true,
//       metadata: {
//         position: { x: -769.4249386835872, y: -157.60341523200253 },
//       },
//       prompt: "how can i help you",
//       model: {
//         model: "gpt-4o",
//         provider: "openai",
//         maxTokens: 1000,
//         temperature: 0.7,
//       },
//       voice: {
//         voiceId: "Elliot",
//         provider: "vapi",
//       },
//       messagePlan: {
//         firstMessage: "Hey there!",
//       },
//     },
//     {
//       name: "conversation_1748200851842",
//       type: "conversation",
//       metadata: {
//         position: { x: -386.3198244303301, y: 43.06173906719056 },
//       },
//       prompt:
//         "Hello, I hope you're doing well. Today, I'm here to help you build a personalized diet and weekly gym workout plan that fits your lifestyle. I'll need to gather some details from you to create something that's truly effective.\nAre you ready to get started?",
//       model: {
//         model: "gpt-4o",
//         provider: "openai",
//         maxTokens: 1000,
//         temperature: 0.7,
//       },
//       variableExtractionPlan: {
//         output: [
//           {
//             enum: [],
//             type: "string",
//             title: "age",
//             description: "Customer's age for appropriate exercise intensity",
//           },
//           {
//             enum: [],
//             type: "string",
//             title: "weight",
//             description: "Customer's weight for BMI calculation",
//           },
//           {
//             enum: [],
//             type: "string",
//             title: "height",
//             description: "Customer's weight for BMI calculation",
//           },
//           {
//             enum: [],
//             type: "string",
//             title: "injuries",
//             description: "Any existing injuries or health conditions to consider",
//           },
//           {
//             enum: [],
//             type: "string",
//             title: "fitness_goal",
//             description: "Primary fitness objective(weight loss, muscle gain,etc.)",
//           },
//           {
//             enum: [],
//             type: "string",
//             title: "workout_days",
//             description: "Number of days per week available for exercise",
//           },
//           {
//             enum: [],
//             type: "string",
//             title: "fitness_level",
//             description: "Current fitness experience (beginner, intermediate, advanced)",
//           },
//           {
//             enum: [],
//             type: "string",
//             title: "dietary_restrictions",
//             description: "Food allergies or dietary preferences to consider",
//           },
//         ],
//       },
//       messagePlan: {
//         firstMessage: "",
//       },
//     },
//     {
//       name: "node_1748201370459",
//       type: "tool",
//       metadata: {
//         position: { x: -981.1532309019464, y: 479.18504754041555 },
//       },
//       tool: {
//         url: "https://tremendous-bison-686.convex.site/vapi/generate-program",
//         body: {
//           type: "object",
//           required: [
//             "age",
//             "weight",
//             "height",
//             "injuries",
//             "fitness_goal",
//             "workout_days",
//             "fitness_level",
//             "dietary_restrictions",
//           ],
//           properties: {
//             age: { type: "string", value: "{{age}}", description: "" },
//             height: { type: "string", value: "{{height}}", description: "" },
//             weight: { type: "string", value: "{{weight}}", description: "" },
//             injuries: { type: "string", value: "{{injuries}}", description: "" },
//             fitness_goal: { type: "string", value: "{{fitness_goal}}", description: "" },
//             workout_days: { type: "string", value: "{{workout_days}}", description: "" },
//             fitness_level: { type: "string", value: "{{fitness_level}}", description: "" },
//             dietary_restrictions: { type: "string", value: "{{dietary_restrictions}}", description: "" },
//           },
//         },
//         type: "apiRequest",
//         method: "POST",
//         function: {
//           name: "untitled_tool",
//           parameters: {
//             type: "object",
//             required: [],
//             properties: {},
//           },
//         },
//       },
//     },
//     {
//       name: "node_1748201490211",
//       type: "conversation",
//       metadata: {
//         position: { x: -460.72705868484724, y: 720.4178062743346 },
//       },
//       prompt:
//         "Thank you for sharing this Information! I'm creating your personalized fitness and nutrition plan right now. You'll be redirected to your profile screen- just refresh the page in a few seconds to view your complete program. We hope that this program will help you to reach your goals. Have a good day.",
//       model: {
//         model: "gpt-4o",
//         provider: "openai",
//         maxTokens: 1000,
//         temperature: 0.7,
//       },
//       messagePlan: {
//         firstMessage: "",
//       },
//     },
//     {
//       name: "node_1748201659939",
//       type: "hangup",
//       metadata: {
//         position: { x: -454.72471019849667, y: 1204.1525175695187 },
//       },
//       messagePlan: {
//         firstMessage: "Alright, have a nice day!",
//       },
//     },
//   ],
//   edges: [
//     {
//       from: "start",
//       to: "conversation_1748200851842",
//       condition: {
//         type: "ai",
//         prompt: "if the user said yes",
//       },
//     },
//     {
//       from: "conversation_1748200851842",
//       to: "node_1748201370459",
//       condition: {
//         type: "ai",
//         prompt: "user said yes",
//       },
//     },
//     {
//       from: "node_1748201370459",
//       to: "node_1748201490211",
//       condition: {
//         type: "ai",
//         prompt: "user said yes",
//       },
//     },
//     {
//       from: "node_1748201490211",
//       to: "node_1748201659939",
//       condition: {
//         type: "ai",
//         prompt: "user said yes",
//       },
//     },
//   ],
// };