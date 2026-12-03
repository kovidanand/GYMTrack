import type { Exercise } from '@/types'

// Video-backed exercise catalog (28 preserved + 32 from namnq/workout-free-videos@v2.0.0)
export const DEFAULT_EXERCISES: Exercise[] = [
  {
    "id": "ex-hyperextension",
    "name": "Back Extension",
    "slug": "hyperextension",
    "description": "A lower back exercise on a 45-degree hyperextension bench that targets the spinal erectors and posterior chain.",
    "instructions": [
      "Position yourself on the 45-degree hyperextension bench with ankles secured.",
      "Cross arms over chest or place hands behind head.",
      "Lower your upper body forward at the hips.",
      "Stop when your upper body is just below parallel to the floor.",
      "Lift your torso back up in line with your legs."
    ],
    "tips": [
      "Keep back straight",
      "Hinge from hips",
      "Engage glutes",
      "Avoid hyperextending spine"
    ],
    "common_mistakes": [
      "Rounding the back",
      "Overextending at the top",
      "Using momentum"
    ],
    "primary_muscle": "glutes",
    "secondary_muscles": [
      "hamstrings",
      "lowerBack"
    ],
    "muscle_group": "glutes",
    "equipment": [
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "compound",
    "image_url": "/images/exercises/hyperextension.jpg",
    "video_url": "/videos/exercises/hyperextension.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "9e8340ea-e476-4840-bd59-47c0425dc9fb",
    "name": "Barbell Curl",
    "slug": "barbell-curl",
    "description": "The standard mass-builder for the biceps.",
    "instructions": [
      "Stand holding a barbell with a shoulder-width underhand grip.",
      "Curl the bar up towards your chest.",
      "Squeeze at the top.",
      "Lower it slowly to the starting position."
    ],
    "tips": [
      "Keep your elbows pinned to your sides.",
      "Don't use momentum from your hips."
    ],
    "common_mistakes": [
      "Swinging the weight.",
      "Letting elbows drift forward at the top."
    ],
    "primary_muscle": "Biceps Brachii",
    "secondary_muscles": [
      "Brachialis",
      "Forearms"
    ],
    "muscle_group": "biceps",
    "equipment": [
      "barbell"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/standing-barbell-curl.jpg",
    "video_url": "/videos/exercises/standing-barbell-curl.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "61481aab-cd06-4e37-89a4-9b12bb23253e",
    "name": "Barbell Row",
    "slug": "barbell-row",
    "description": "A heavy compound movement for building overall back thickness and strength.",
    "instructions": [
      "Stand over a barbell with feet shoulder-width apart.",
      "Hinge at the hips, keeping your back straight, and grip the bar.",
      "Pull the bar to your lower ribcage.",
      "Lower the bar back to the floor."
    ],
    "tips": [
      "Keep your torso nearly parallel to the floor.",
      "Squeeze your shoulder blades together at the top."
    ],
    "common_mistakes": [
      "Rounding the lower back.",
      "Using too much momentum (jerking).",
      "Standing too upright."
    ],
    "primary_muscle": "Latissimus Dorsi",
    "secondary_muscles": [
      "Rhomboids",
      "Trapezius",
      "Biceps",
      "Erector Spinae"
    ],
    "muscle_group": "back",
    "equipment": [
      "barbell"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "horizontal_pull",
    "image_url": "/images/exercises/bent-over-row.jpg",
    "video_url": "/videos/exercises/bent-over-row.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "ex-barbell-shrug",
    "name": "Barbell Shrug",
    "slug": "barbell-shrug",
    "description": "A standing trap exercise where you hold a barbell at your thighs and lift your shoulders straight up and down.",
    "instructions": [
      "Stand tall with your feet hip- to shoulder-width apart and hold the barbell in front of your thighs with an overhand grip.",
      "Let your arms hang straight, brace your torso, and keep your chest up.",
      "Lift your shoulders straight up toward your ears without bending your elbows or leaning back.",
      "Pause briefly at the top and squeeze your upper traps.",
      "Lower your shoulders under control until they return to the starting position."
    ],
    "tips": [
      "Shoulders straight up",
      "Arms stay long",
      "Chest tall",
      "No rolling"
    ],
    "common_mistakes": [
      "Bending the elbows to curl the bar upward.",
      "Rolling the shoulders forward or backward at the top.",
      "Leaning back and swinging the torso to move the bar.",
      "Letting the head jut forward as the shoulders rise."
    ],
    "primary_muscle": "traps",
    "secondary_muscles": [],
    "muscle_group": "traps",
    "equipment": [
      "barbell"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/barbell-shrug.jpg",
    "video_url": "/videos/exercises/barbell-shrug.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "7fdf4865-acd8-4f9d-8692-6c5370b63fe8",
    "name": "Barbell Squat",
    "slug": "barbell-squat",
    "description": "The king of lower body exercises, building massive strength and size in the quads, glutes, and core.",
    "instructions": [
      "Position a barbell on your upper back.",
      "Stand with feet shoulder-width apart, toes pointed slightly out.",
      "Push your hips back and bend your knees to lower into a squat.",
      "Keep your chest up and back straight.",
      "Drive through your heels to stand back up."
    ],
    "tips": [
      "Brace your core like you are about to be punched.",
      "Ensure your knees track over your toes.",
      "Squat to at least parallel (hips in line with knees)."
    ],
    "common_mistakes": [
      "Knees caving inwards (valgus collapse).",
      "Rounding the lower back (butt wink).",
      "Lifting the heels off the floor."
    ],
    "primary_muscle": "Quadriceps",
    "secondary_muscles": [
      "Glutes",
      "Hamstrings",
      "Core",
      "Erector Spinae"
    ],
    "muscle_group": "legs",
    "equipment": [
      "barbell"
    ],
    "difficulty": "advanced",
    "exercise_type": "strength",
    "movement_pattern": "squat",
    "image_url": "/images/exercises/barbell-back-squat.jpg",
    "video_url": "/videos/exercises/barbell-back-squat.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "ex-barbell-upright-row",
    "name": "Barbell Upright Row",
    "slug": "barbell-upright-row",
    "description": "A compound barbell lift with a wide grip to target the shoulders and upper back.",
    "instructions": [
      "Stand upright with feet shoulder width apart.",
      "Hold the barbell using a wide, overhand grip.",
      "Let the bar rest in front of your thighs.",
      "Lift the bar straight up toward your chest, elbows out to the sides.",
      "Lower the bar slowly to the starting position."
    ],
    "tips": [
      "Lead with your elbows",
      "Keep bar close to your body",
      "Stop at upper chest",
      "Maintain neutral spine"
    ],
    "common_mistakes": [
      "Shrugging shoulders excessively",
      "Using too much momentum",
      "Hands too close"
    ],
    "primary_muscle": "traps",
    "secondary_muscles": [
      "shoulders"
    ],
    "muscle_group": "traps",
    "equipment": [
      "barbell"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "compound",
    "image_url": "/images/exercises/barbell-upright-row.jpg",
    "video_url": "/videos/exercises/barbell-upright-row.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-cable-hip-abduction",
    "name": "Cable Hip Abduction",
    "slug": "cable-hip-abduction",
    "description": "A seated machine exercise where you press your legs outward against pads to train the hip abductors and outer glutes.",
    "instructions": [
      "Adjust the seat so your knees bend about 90 degrees and the thigh pads rest against the outside of your legs.",
      "Sit tall with your back against the pad, place your feet on the footrests, and grip the handles.",
      "Start with your legs together and your knees aligned with the machine's pivot.",
      "Drive your knees outward against the pads until your legs are as wide as your comfortable range allows.",
      "Pause briefly with your hips still on the seat.",
      "Bring your legs back together slowly until the pads nearly touch, then repeat."
    ],
    "tips": [
      "Sit tall",
      "Drive knees out",
      "Control the return",
      "Keep hips on seat"
    ],
    "common_mistakes": [
      "Leaning the torso forward or rocking back to move the weight.",
      "Letting the legs snap back together on the return.",
      "Lifting the hips off the seat at the widest point.",
      "Turning the feet excessively to cheat the movement."
    ],
    "primary_muscle": "abductors",
    "secondary_muscles": [
      "glutes"
    ],
    "muscle_group": "glutes",
    "equipment": [
      "cable"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/cable-hip-abduction.jpg",
    "video_url": "/videos/exercises/cable-hip-abduction.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-bent-over-low-pulley-rear-delt-fly",
    "name": "Cable Rear Delt Fly",
    "slug": "bent-over-low-pulley-rear-delt-fly",
    "description": "A cable rear-delt fly where you pull crossed low handles out and back to train the back of the shoulders and upper back.",
    "instructions": [
      "Set both cable handles to the low pulleys and stand centered between them.",
      "Grab the left handle in your right hand and the right handle in your left hand, then step forward to create tension.",
      "Hinge forward slightly with a soft bend in your knees and keep your chest up and back flat.",
      "Start with your arms angled down and crossed in front of you, elbows slightly bent.",
      "Pull both arms out and back in a wide arc until your hands reach about shoulder height.",
      "Squeeze your rear shoulders and upper back at the end position.",
      "Return the handles slowly to the start without shrugging or changing your torso position."
    ],
    "tips": [
      "Lead with your elbows",
      "Keep a soft elbow bend",
      "Chest up, back flat",
      "Don't shrug your shoulders"
    ],
    "common_mistakes": [
      "Standing fully upright and turning it into a row",
      "Bending and straightening the elbows during the rep",
      "Shrugging the shoulders up toward the ears",
      "Swinging the torso to move the handles"
    ],
    "primary_muscle": "shoulders",
    "secondary_muscles": [
      "upperBack"
    ],
    "muscle_group": "shoulders",
    "equipment": [
      "cable"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/bent-over-low-pulley-rear-delt-fly.jpg",
    "video_url": "/videos/exercises/bent-over-low-pulley-rear-delt-fly.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "693fd85f-7866-46b8-b7d4-e6aa9ba1b791",
    "name": "Calf Raise",
    "slug": "calf-raise",
    "description": "Isolates the calf muscles (gastrocnemius and soleus).",
    "instructions": [
      "Stand on the edge of a step or platform.",
      "Let your heels drop below the edge to stretch.",
      "Push up onto your toes as high as possible.",
      "Lower slowly."
    ],
    "tips": [
      "Pause at the bottom for a deep stretch, and at the top for a hard contraction.",
      "Perform these slowly to avoid bouncing."
    ],
    "common_mistakes": [
      "Bouncing at the bottom.",
      "Not getting a full stretch or full contraction."
    ],
    "primary_muscle": "Calves",
    "secondary_muscles": [],
    "muscle_group": "legs",
    "equipment": [
      "machine",
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/standing-machine-calf-raise.jpg",
    "video_url": "/videos/exercises/standing-machine-calf-raise.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-chest-dip",
    "name": "Chest Dip",
    "slug": "chest-dip",
    "description": "A compound bodyweight exercise performed on parallel bars to target the chest, shoulders, and triceps.",
    "instructions": [
      "Grip parallel bars and lift to start.",
      "Lean torso forward and bend elbows.",
      "Lower until upper arms are parallel to floor.",
      "Pause at the bottom, feeling the stretch.",
      "Push up through palms, returning to start."
    ],
    "tips": [
      "Lean forward",
      "Keep elbows out to sides",
      "Descend under control",
      "Avoid locking elbows at top"
    ],
    "common_mistakes": [
      "Staying too upright (triceps focus)",
      "Going too deep",
      "Flaring elbows excessively"
    ],
    "primary_muscle": "chest",
    "secondary_muscles": [
      "triceps",
      "shoulders"
    ],
    "muscle_group": "chest",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "compound",
    "image_url": "/images/exercises/chest-dip.jpg",
    "video_url": "/videos/exercises/chest-dip.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "23507a6b-4eb0-47af-a9ea-e98a3d85ab12",
    "name": "Chest-Supported Row",
    "slug": "chest-supported-row",
    "description": "A strict upper-back rowing exercise eliminating lower back fatigue by bracing the chest against an incline bench.",
    "instructions": [
      "Lie face down on an incline bench set to 30 to 45 degrees holding dumbbells or a barbell.",
      "Let arms hang straight down with palms facing each other.",
      "Retract shoulder blades and row the weights up until upper arms align with torso.",
      "Lower slowly until lats and rhomboids are fully stretched."
    ],
    "tips": [
      "Keep chest firmly against the pad throughout.",
      "Pull with your elbows, not your biceps."
    ],
    "common_mistakes": [
      "Lifting chest off the pad.",
      "Jerking the weights with shoulder shrugging."
    ],
    "primary_muscle": "Rhomboids",
    "secondary_muscles": [
      "Latissimus Dorsi",
      "Trapezius",
      "Posterior Deltoid",
      "Biceps"
    ],
    "muscle_group": "back",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "horizontal_pull",
    "image_url": "/images/exercises/machine-t-bar-row.jpg",
    "video_url": "/videos/exercises/machine-t-bar-row.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-07T06:25:30.471637+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "beb61d2f-2237-4849-b399-aacaca501e94",
    "name": "Close-Grip Bench Press",
    "slug": "close-grip-bench-press",
    "description": "A compound movement that shifts focus from the chest to the triceps.",
    "instructions": [
      "Lie on a bench and grip the bar with hands shoulder-width apart.",
      "Lower the bar to your lower chest, keeping elbows tucked close to your body.",
      "Press the bar back up."
    ],
    "tips": [
      "Don't grip too narrow, as it puts stress on the wrists.",
      "Keep elbows tucked in."
    ],
    "common_mistakes": [
      "Flaring elbows out.",
      "Bouncing the bar on the chest."
    ],
    "primary_muscle": "Triceps Brachii",
    "secondary_muscles": [
      "Pectoralis Major",
      "Anterior Deltoid"
    ],
    "muscle_group": "triceps",
    "equipment": [
      "barbell",
      "bench"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "horizontal_push",
    "image_url": "/images/exercises/close-grip-bench-press.jpg",
    "video_url": "/videos/exercises/close-grip-bench-press.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-cradle-walk",
    "name": "Cradle Walk",
    "slug": "cradle-walk",
    "description": "Cradle Walk targeting hipFlexors.",
    "instructions": [
      "Lift one shin and hug it toward the chest",
      "Rise onto the standing toes",
      "Step forward and switch sides"
    ],
    "tips": [
      "Lift one shin and hug it toward the chest",
      "Rise onto the standing toes",
      "Step forward and switch sides"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "hipFlexors",
    "secondary_muscles": [
      "glutes"
    ],
    "muscle_group": "legs",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "mobility",
    "movement_pattern": "mobility",
    "image_url": "/images/exercises/cradle-walk.jpg",
    "video_url": "/videos/exercises/cradle-walk.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "8a2e3a69-0d06-4e79-9765-7a4440b28234",
    "name": "Crunch",
    "slug": "crunch",
    "description": "A basic isolation movement for the rectus abdominis.",
    "instructions": [
      "Lie on your back with knees bent and feet flat.",
      "Place hands lightly behind your head.",
      "Contract your abs to lift your shoulder blades off the floor.",
      "Lower slowly."
    ],
    "tips": [
      "Focus on contracting the abs, not pulling with the neck.",
      "Keep your lower back pressed into the floor."
    ],
    "common_mistakes": [
      "Pulling on the neck.",
      "Using momentum."
    ],
    "primary_muscle": "Core",
    "secondary_muscles": [],
    "muscle_group": "core",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/sit-up.jpg",
    "video_url": "/videos/exercises/sit-up.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "af2804eb-7ebe-4691-be28-868511423558",
    "name": "Deadlift",
    "slug": "deadlift",
    "description": "The ultimate test of total body strength, targeting the posterior chain from calves to traps.",
    "instructions": [
      "Stand with feet hip-width apart, bar over mid-foot.",
      "Hinge at the hips and grab the bar just outside your legs.",
      "Drop your hips slightly, lift your chest, and flatten your back.",
      "Drive through your legs and stand up straight.",
      "Lower the bar by hinging at the hips first, then bending the knees."
    ],
    "tips": [
      "Keep the bar close to your body throughout the lift.",
      "Brace your core heavily.",
      "Think about pushing the floor away."
    ],
    "common_mistakes": [
      "Rounding the lower back (cat back).",
      "Starting with hips too low (squatting the weight).",
      "Jerking the bar off the floor."
    ],
    "primary_muscle": "Erector Spinae",
    "secondary_muscles": [
      "Glutes",
      "Hamstrings",
      "Quadriceps",
      "Trapezius",
      "Core"
    ],
    "muscle_group": "back",
    "equipment": [
      "barbell"
    ],
    "difficulty": "advanced",
    "exercise_type": "strength",
    "movement_pattern": "hinge",
    "image_url": "/images/exercises/stiff-leg-deadlift.jpg",
    "video_url": "/videos/exercises/stiff-leg-deadlift.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "ex-deep-squat-prying",
    "name": "Deep Squat Pry",
    "slug": "deep-squat-prying",
    "description": "Deep Squat Pry targeting adductors.",
    "instructions": [
      "Sink into a deep squat, heels down",
      "Use the elbows to press the knees out",
      "Shift side to side slowly"
    ],
    "tips": [
      "Sink into a deep squat, heels down",
      "Use the elbows to press the knees out",
      "Shift side to side slowly"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "adductors",
    "secondary_muscles": [
      "hipFlexors"
    ],
    "muscle_group": "legs",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "mobility",
    "movement_pattern": "mobility",
    "image_url": "/images/exercises/deep-squat-prying.jpg",
    "video_url": "/videos/exercises/deep-squat-prying.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "5c5ba270-a94e-435a-b46c-77f5b59eb20a",
    "name": "Dumbbell Bench Press",
    "slug": "dumbbell-bench-press",
    "description": "A chest press using dumbbells, allowing for a greater range of motion and independent arm movement.",
    "instructions": [
      "Sit on a bench with dumbbells on your thighs.",
      "Kick the weights up as you lie back.",
      "Press the dumbbells up until your arms are extended.",
      "Lower them slowly until you feel a stretch in your chest."
    ],
    "tips": [
      "Keep your wrists straight.",
      "Tuck your elbows to about 45 degrees."
    ],
    "common_mistakes": [
      "Dropping the weights ungraciously.",
      "Not going deep enough."
    ],
    "primary_muscle": "Pectoralis Major",
    "secondary_muscles": [
      "Anterior Deltoid",
      "Triceps"
    ],
    "muscle_group": "chest",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "horizontal_push",
    "image_url": "/images/exercises/dumbbell-bench-press.jpg",
    "video_url": "/videos/exercises/dumbbell-bench-press.mp4",
    "is_compound": true,
    "is_unilateral": true,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-dumbbell-shrug",
    "name": "Dumbbell Shrug",
    "slug": "dumbbell-shrug",
    "description": "An isolation exercise where you hold dumbbells at your sides and lift your shoulders up to train the trapezius muscles.",
    "instructions": [
      "Stand tall with a dumbbell in each hand at your sides and your feet about hip-width apart.",
      "Let your arms hang straight with your palms facing your body.",
      "Lift your shoulders straight up toward your ears without bending your elbows.",
      "Pause briefly at the top while keeping your torso still.",
      "Lower your shoulders back down under control to the start position and repeat."
    ],
    "tips": [
      "Shoulders straight up",
      "Arms stay long",
      "Neck relaxed",
      "Control the lowering"
    ],
    "common_mistakes": [
      "Rolling the shoulders in circles instead of lifting straight up and down.",
      "Bending the elbows and turning the move into an upright row.",
      "Leaning the torso back or forward to swing the dumbbells.",
      "Jutting the head forward as the shoulders rise."
    ],
    "primary_muscle": "traps",
    "secondary_muscles": [],
    "muscle_group": "traps",
    "equipment": [
      "dumbbell"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/dumbbell-shrug.jpg",
    "video_url": "/videos/exercises/dumbbell-shrug.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "bace57b3-f217-4f6c-a07e-7dc2209543fd",
    "name": "Farmer's Walk",
    "slug": "farmers-walk",
    "description": "A simple but brutal exercise for grip strength, core stability, and overall conditioning.",
    "instructions": [
      "Pick up a heavy dumbbell or kettlebell in each hand.",
      "Stand tall with shoulders back and core braced.",
      "Walk forward with short, quick steps for a set distance or time."
    ],
    "tips": [
      "Keep your chest up and look straight ahead.",
      "Don't let the weights rest against your legs."
    ],
    "common_mistakes": [
      "Slouching or rounding the shoulders.",
      "Taking strides that are too long."
    ],
    "primary_muscle": "Full Body",
    "secondary_muscles": [
      "Forearms",
      "Core",
      "Trapezius"
    ],
    "muscle_group": "full_body",
    "equipment": [
      "dumbbell",
      "kettlebell"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "carry",
    "image_url": "/images/exercises/plate-pinch-carry.jpg",
    "video_url": "/videos/exercises/plate-pinch-carry.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-fire-hydrant-circles",
    "name": "Fire Hydrant Circles",
    "slug": "fire-hydrant-circles",
    "description": "Fire Hydrant Circles targeting hipFlexors.",
    "instructions": [
      "Hands under shoulders, knees under hips",
      "Draw big circles with one knee",
      "Keep the torso still"
    ],
    "tips": [
      "Hands under shoulders, knees under hips",
      "Draw big circles with one knee",
      "Keep the torso still"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "hipFlexors",
    "secondary_muscles": [
      "abductors"
    ],
    "muscle_group": "legs",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "mobility",
    "movement_pattern": "mobility",
    "image_url": "/images/exercises/fire-hydrant-circles.jpg",
    "video_url": "/videos/exercises/fire-hydrant-circles.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-good-mornings",
    "name": "Good Morning",
    "slug": "good-mornings",
    "description": "Good Morning targeting glutes.",
    "instructions": [
      "Bar on the upper back, soft knees",
      "Push the hips back until the torso nears parallel",
      "Stand up by squeezing the glutes"
    ],
    "tips": [
      "Bar on the upper back, soft knees",
      "Push the hips back until the torso nears parallel",
      "Stand up by squeezing the glutes"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "glutes",
    "secondary_muscles": [
      "hamstrings",
      "lowerBack"
    ],
    "muscle_group": "glutes",
    "equipment": [
      "barbell"
    ],
    "difficulty": "advanced",
    "exercise_type": "strength",
    "movement_pattern": "compound",
    "image_url": "/images/exercises/good-mornings.jpg",
    "video_url": "/videos/exercises/good-mornings.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "05fdb580-f3e7-417c-b7bb-625bce07149b",
    "name": "Hack Squat",
    "slug": "hack-squat",
    "description": "A machine-based squat that isolates quadriceps with safe pelvic back support.",
    "instructions": [
      "Position back and shoulders securely against machine pads with feet shoulder-width on platform.",
      "Disengage safety handles and lower carriage until thighs are parallel to footplate.",
      "Drive forcefully through mid-foot and heels back to near lockout."
    ],
    "tips": [
      "Do not let lower back round off the pad at bottom of movement.",
      "Keep knees tracking over toes."
    ],
    "common_mistakes": [
      "Bouncing out of the bottom.",
      "Locking out knees aggressively."
    ],
    "primary_muscle": "Quadriceps",
    "secondary_muscles": [
      "Gluteus Maximus",
      "Hamstrings"
    ],
    "muscle_group": "legs",
    "equipment": [
      "machine"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "squat",
    "image_url": "/images/exercises/machine-hack-squat.jpg",
    "video_url": "/videos/exercises/machine-hack-squat.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-07T06:25:30.471637+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "ex-hip-adduction-machine",
    "name": "Hip Adduction Machine",
    "slug": "hip-adduction-machine",
    "description": "A seated machine exercise that trains the inner thighs by bringing the legs together against resistance.",
    "instructions": [
      "Adjust the seat and pads so your knees line up with the machine's pivot point.",
      "Sit tall with your back against the pad, place your legs outside the thigh pads, and grab the handles.",
      "Set your feet flat on the footrests and start with your legs comfortably apart.",
      "Bring your legs together by pressing inward against the pads.",
      "Squeeze your inner thighs briefly when the pads come together.",
      "Return the pads outward slowly until you reach the start position without letting the weight slam."
    ],
    "tips": [
      "Sit tall",
      "Control both directions",
      "Squeeze inner thighs",
      "Keep hips still"
    ],
    "common_mistakes": [
      "Leaning forward or lifting the lower back off the pad.",
      "Letting the pads fly open on the way back.",
      "Using short, bouncing reps instead of controlled motion.",
      "Turning the feet and knees excessively to force the movement."
    ],
    "primary_muscle": "adductors",
    "secondary_muscles": [],
    "muscle_group": "legs",
    "equipment": [
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/hip-adduction-machine.jpg",
    "video_url": "/videos/exercises/hip-adduction-machine.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "a7ba0626-e630-48da-ab0f-fcfe46421275",
    "name": "Hip Thrust",
    "slug": "hip-thrust",
    "description": "The premier isolation exercise for building glute strength and size.",
    "instructions": [
      "Place your upper back against a bench.",
      "Roll a padded barbell over your hips.",
      "Plant feet flat on the floor, shoulder-width apart.",
      "Drive hips upward until your torso is parallel to the floor.",
      "Squeeze glutes at the top."
    ],
    "tips": [
      "Keep your chin tucked and look forward.",
      "Drive through your heels."
    ],
    "common_mistakes": [
      "Overextending the lower back at the top.",
      "Using the lower back instead of the glutes."
    ],
    "primary_muscle": "Glutes",
    "secondary_muscles": [
      "Hamstrings",
      "Core"
    ],
    "muscle_group": "legs",
    "equipment": [
      "barbell",
      "bench"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "hinge",
    "image_url": "/images/exercises/barbell-hip-thrust.jpg",
    "video_url": "/videos/exercises/barbell-hip-thrust.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "79a5b859-ef4e-4350-b653-2e18d6585197",
    "name": "Incline Bench Press",
    "slug": "incline-bench-press",
    "description": "A variation of the bench press performed on an incline bench, targeting the upper portion of the chest.",
    "instructions": [
      "Set an incline bench to 30-45 degrees.",
      "Grip the bar slightly wider than shoulder-width.",
      "Lower the bar to your upper chest.",
      "Press back up to the starting position."
    ],
    "tips": [
      "Don't set the incline too high, or it becomes a shoulder press.",
      "Control the descent."
    ],
    "common_mistakes": [
      "Arching the back excessively to flatten the chest angle.",
      "Bouncing the bar."
    ],
    "primary_muscle": "Upper Pectoralis Major",
    "secondary_muscles": [
      "Anterior Deltoid",
      "Triceps"
    ],
    "muscle_group": "chest",
    "equipment": [
      "barbell",
      "bench"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "horizontal_push",
    "image_url": "/images/exercises/incline-bench-press.jpg",
    "video_url": "/videos/exercises/incline-bench-press.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "29ae63b1-8178-4607-b56f-7c040e0a2d4c",
    "name": "Incline Dumbbell Curl",
    "slug": "incline-dumbbell-curl",
    "description": "Places biceps in maximum stretch by extending the shoulder behind the torso.",
    "instructions": [
      "Set an incline bench to 45 to 60 degrees and sit holding dumbbells with arms hanging straight.",
      "Keep upper arms fixed perpendicular to the floor.",
      "Curl dumbbells upward while supinating wrists so palms face shoulders at top.",
      "Lower slowly until arms are fully extended and biceps are stretched."
    ],
    "tips": [
      "Keep elbows pinned back; do not let elbows drift forward.",
      "Control the lowering phase for 2-3 seconds."
    ],
    "common_mistakes": [
      "Using shoulder momentum to swing weights forward.",
      "Incomplete elbow extension."
    ],
    "primary_muscle": "Biceps Brachii",
    "secondary_muscles": [
      "Brachialis",
      "Brachioradialis"
    ],
    "muscle_group": "biceps",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/incline-dumbbell-curl.jpg",
    "video_url": "/videos/exercises/incline-dumbbell-curl.mp4",
    "is_compound": false,
    "is_unilateral": true,
    "created_at": "2026-09-07T06:25:30.471637+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "ex-it-band-foam-rolling",
    "name": "IT Band Foam Rolling",
    "slug": "it-band-foam-rolling",
    "description": "IT Band Foam Rolling targeting itBand.",
    "instructions": [
      "Lie on your side over the roller",
      "Roll from hip to just above the knee",
      "Pause on tight spots for a breath"
    ],
    "tips": [
      "Lie on your side over the roller",
      "Roll from hip to just above the knee",
      "Pause on tight spots for a breath"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "itBand",
    "secondary_muscles": [
      "quads"
    ],
    "muscle_group": "legs",
    "equipment": [
      "none"
    ],
    "difficulty": "beginner",
    "exercise_type": "stretching",
    "movement_pattern": "recovery",
    "image_url": "/images/exercises/it-band-foam-rolling.jpg",
    "video_url": "/videos/exercises/it-band-foam-rolling.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-tall-kneeling-cable-chop",
    "name": "Kneeling Cable Chop",
    "slug": "tall-kneeling-cable-chop",
    "description": "A standing cable rotation that trains the obliques by twisting the torso diagonally across the body.",
    "instructions": [
      "Set the cable handle at about shoulder height and stand sideways to the machine with feet hip-width apart.",
      "Grab the handle with both hands and extend your arms in front of your chest with a soft bend in your elbows.",
      "Brace your core and rotate your torso away from the machine while guiding the handle diagonally down across your body.",
      "Keep your hips mostly still and finish with your hands near the outside of your opposite hip.",
      "Control the handle back to the start, then repeat all reps before switching sides or reverse the path to move from low to high."
    ],
    "tips": [
      "Rotate through your ribs",
      "Keep hips quiet",
      "Move on a diagonal",
      "Brace before you twist"
    ],
    "common_mistakes": [
      "Turning the hips and feet with the cable",
      "Bending and straightening the elbows to move the weight",
      "Letting the cable yank the torso back",
      "Shrugging the shoulders toward the ears"
    ],
    "primary_muscle": "obliques",
    "secondary_muscles": [
      "abs"
    ],
    "muscle_group": "core",
    "equipment": [
      "cable"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/tall-kneeling-cable-chop.jpg",
    "video_url": "/videos/exercises/tall-kneeling-cable-chop.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-tall-kneeling-cable-lift",
    "name": "Kneeling Cable Lift",
    "slug": "tall-kneeling-cable-lift",
    "description": "Kneeling Cable Lift targeting obliques.",
    "instructions": [
      "Kneel tall, hips square",
      "Lift the rope diagonally across the body",
      "Resist rotation on the way back"
    ],
    "tips": [
      "Kneel tall, hips square",
      "Lift the rope diagonally across the body",
      "Resist rotation on the way back"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "obliques",
    "secondary_muscles": [
      "abs"
    ],
    "muscle_group": "core",
    "equipment": [
      "cable"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/tall-kneeling-cable-lift.jpg",
    "video_url": "/videos/exercises/tall-kneeling-cable-lift.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-kneeling-posterior-hip-capsule-mobilization",
    "name": "Kneeling Hip Capsule Mobilization",
    "slug": "kneeling-posterior-hip-capsule-mobilization",
    "description": "Kneeling Hip Capsule Mobilization targeting hipFlexors.",
    "instructions": [
      "Kneel with one leg crossed behind",
      "Shift the hips back and to the side",
      "Breathe into the stretch"
    ],
    "tips": [
      "Kneel with one leg crossed behind",
      "Shift the hips back and to the side",
      "Breathe into the stretch"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "hipFlexors",
    "secondary_muscles": [
      "glutes"
    ],
    "muscle_group": "legs",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "mobility",
    "movement_pattern": "mobility",
    "image_url": "/images/exercises/kneeling-posterior-hip-capsule-mobilization.jpg",
    "video_url": "/videos/exercises/kneeling-posterior-hip-capsule-mobilization.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "e605810b-0e4e-47c8-9638-756225e9a921",
    "name": "Lat Pulldown",
    "slug": "lat-pulldown",
    "description": "A machine-based exercise mimicking the pull-up, excellent for developing back width.",
    "instructions": [
      "Sit at the pulldown machine and adjust the knee pad.",
      "Grip the bar slightly wider than shoulder-width.",
      "Pull the bar down to your upper chest.",
      "Slowly return the bar to the top."
    ],
    "tips": [
      "Lean back slightly.",
      "Initiate the pull with your lats, not your biceps."
    ],
    "common_mistakes": [
      "Pulling the bar behind the neck.",
      "Using momentum to jerk the weight down."
    ],
    "primary_muscle": "Latissimus Dorsi",
    "secondary_muscles": [
      "Biceps",
      "Rear Deltoids",
      "Rhomboids"
    ],
    "muscle_group": "back",
    "equipment": [
      "cable",
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "vertical_pull",
    "image_url": "/images/exercises/lat-pull-down.jpg",
    "video_url": "/videos/exercises/lat-pull-down.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-alternating-lateral-lunge-with-overhead-reach",
    "name": "Lateral Lunge with Reach",
    "slug": "alternating-lateral-lunge-with-overhead-reach",
    "description": "Lateral Lunge with Reach targeting adductors.",
    "instructions": [
      "Step wide and sit into one hip",
      "Reach both arms overhead",
      "Alternate sides with control"
    ],
    "tips": [
      "Step wide and sit into one hip",
      "Reach both arms overhead",
      "Alternate sides with control"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "adductors",
    "secondary_muscles": [
      "glutes",
      "quads"
    ],
    "muscle_group": "legs",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "mobility",
    "movement_pattern": "mobility",
    "image_url": "/images/exercises/alternating-lateral-lunge-with-overhead-reach.jpg",
    "video_url": "/videos/exercises/alternating-lateral-lunge-with-overhead-reach.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "68591e6d-9ce1-477c-ac24-3c1ec9c169c5",
    "name": "Lateral Raise",
    "slug": "lateral-raise",
    "description": "The premier isolation exercise for the medial delts, essential for shoulder width.",
    "instructions": [
      "Stand holding dumbbells at your sides.",
      "Raise your arms straight out to the sides until they are parallel to the floor.",
      "Slowly lower them back down."
    ],
    "tips": [
      "Lead with your elbows, keeping them slightly higher than your wrists.",
      "Use a light weight and focus on the muscle."
    ],
    "common_mistakes": [
      "Swinging the weight using momentum.",
      "Shrugging the shoulders."
    ],
    "primary_muscle": "Medial Deltoid",
    "secondary_muscles": [
      "Anterior Deltoid"
    ],
    "muscle_group": "shoulders",
    "equipment": [
      "dumbbell"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/dumbbell-lateral-raise.jpg",
    "video_url": "/videos/exercises/dumbbell-lateral-raise.mp4",
    "is_compound": false,
    "is_unilateral": true,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "4f4c8c63-bd5e-4829-a61d-63c43f2889a9",
    "name": "Leg Curl",
    "slug": "leg-curl",
    "description": "An isolation exercise for the hamstrings, usually performed on a machine.",
    "instructions": [
      "Adjust the machine so the pad sits just above your heels.",
      "Lie face down (or sit) and curl your legs up towards your glutes.",
      "Lower slowly."
    ],
    "tips": [
      "Control the eccentric portion (lowering).",
      "Squeeze hard at the top."
    ],
    "common_mistakes": [
      "Using momentum.",
      "Lifting the hips off the pad."
    ],
    "primary_muscle": "Hamstrings",
    "secondary_muscles": [],
    "muscle_group": "legs",
    "equipment": [
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/seated-leg-curl.jpg",
    "video_url": "/videos/exercises/seated-leg-curl.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "89e67bae-8735-4799-9c97-6e42e3faa93e",
    "name": "Leg Press",
    "slug": "leg-press",
    "description": "A machine-based compound movement for the lower body, reducing stress on the lower back.",
    "instructions": [
      "Sit in the leg press machine and place feet on the sled.",
      "Lower the sled until your knees are bent at 90 degrees.",
      "Press the sled back up."
    ],
    "tips": [
      "Don't lock out your knees at the top.",
      "Keep your lower back pressed flat against the pad."
    ],
    "common_mistakes": [
      "Locking knees forcefully.",
      "Letting the lower back round off the pad at the bottom.",
      "Half reps."
    ],
    "primary_muscle": "Quadriceps",
    "secondary_muscles": [
      "Glutes",
      "Hamstrings",
      "Calves"
    ],
    "muscle_group": "legs",
    "equipment": [
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "squat",
    "image_url": "/images/exercises/leg-press.jpg",
    "video_url": "/videos/exercises/leg-press.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-45-degree-leg-press-calf-raise",
    "name": "Leg Press Calf Raise",
    "slug": "45-degree-leg-press-calf-raise",
    "description": "A seated calf exercise on a 45-degree sled where you press through the balls of your feet to raise and lower the heels.",
    "instructions": [
      "Sit in the 45-degree sled machine and place the balls of both feet on the lower edge of the platform with your heels hanging off.",
      "Straighten your legs enough to support the sled and keep a small bend in your knees.",
      "Let your heels drop down by bending at the ankles until you feel a stretch in your calves.",
      "Press through the balls of your feet and raise your heels as high as you can.",
      "Pause briefly at the top while keeping your legs steady.",
      "Lower your heels under control back to the stretched position and repeat."
    ],
    "tips": [
      "Drive through the balls of feet",
      "Lift heels as high as possible",
      "Control the heel drop",
      "Keep knees softly bent"
    ],
    "common_mistakes": [
      "Bending and straightening the knees instead of moving only at the ankles",
      "Placing the whole foot flat on the platform so the heels cannot drop",
      "Bouncing out of the bottom instead of lowering under control",
      "Turning the toes excessively in or out during the rep"
    ],
    "primary_muscle": "calves",
    "secondary_muscles": [],
    "muscle_group": "calves",
    "equipment": [
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/45-degree-leg-press-calf-raise.jpg",
    "video_url": "/videos/exercises/45-degree-leg-press-calf-raise.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "82f95357-3d95-4e56-b641-fe80936950bb",
    "name": "Leg Raise",
    "slug": "leg-raise",
    "description": "A floor-based core exercise focusing on the lower abdominals.",
    "instructions": [
      "Lie on your back with legs straight.",
      "Keep lower back pressed into the floor.",
      "Raise your legs until they point at the ceiling.",
      "Lower them slowly, stopping just before they touch the floor."
    ],
    "tips": [
      "Place hands under your glutes for lower back support if needed.",
      "Don't let your lower back arch."
    ],
    "common_mistakes": [
      "Arching the lower back.",
      "Dropping the legs quickly."
    ],
    "primary_muscle": "Core",
    "secondary_muscles": [
      "Hip Flexors"
    ],
    "muscle_group": "core",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/lying-floor-leg-raise.jpg",
    "video_url": "/videos/exercises/lying-floor-leg-raise.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-neck-tiger-tail",
    "name": "Neck Release",
    "slug": "neck-tiger-tail",
    "description": "Neck Release targeting neck.",
    "instructions": [
      "Roll the stick along the side of the neck",
      "Use gentle pressure only",
      "Turn the head slowly while rolling"
    ],
    "tips": [
      "Roll the stick along the side of the neck",
      "Use gentle pressure only",
      "Turn the head slowly while rolling"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "neck",
    "secondary_muscles": [
      "traps"
    ],
    "muscle_group": "traps",
    "equipment": [
      "none"
    ],
    "difficulty": "beginner",
    "exercise_type": "stretching",
    "movement_pattern": "recovery",
    "image_url": "/images/exercises/neck-tiger-tail.jpg",
    "video_url": "/videos/exercises/neck-tiger-tail.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-nordic-hamstring-curl",
    "name": "Nordic Hamstring Curl",
    "slug": "nordic-hamstring-curl",
    "description": "Nordic Hamstring Curl targeting hamstrings.",
    "instructions": [
      "Kneel with ankles anchored",
      "Lower the body forward as slowly as possible",
      "Catch with the hands, push back up"
    ],
    "tips": [
      "Kneel with ankles anchored",
      "Lower the body forward as slowly as possible",
      "Catch with the hands, push back up"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "hamstrings",
    "secondary_muscles": [],
    "muscle_group": "hamstrings",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "advanced",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/nordic-hamstring-curl.jpg",
    "video_url": "/videos/exercises/nordic-hamstring-curl.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "33f1883a-930c-4c97-9d33-7a210b1d418c",
    "name": "Overhead Press",
    "slug": "overhead-press",
    "description": "A strict standing press that builds overall shoulder and tricep strength.",
    "instructions": [
      "Stand with feet shoulder-width apart.",
      "Hold the bar at shoulder level with a grip slightly wider than shoulders.",
      "Press the bar overhead until arms are locked.",
      "Lower the bar back to the shoulders."
    ],
    "tips": [
      "Squeeze your glutes and brace your core.",
      "Keep your elbows slightly in front of the bar."
    ],
    "common_mistakes": [
      "Leaning back excessively.",
      "Using leg drive (making it a push press)."
    ],
    "primary_muscle": "Anterior Deltoid",
    "secondary_muscles": [
      "Medial Deltoid",
      "Triceps",
      "Upper Trapezius"
    ],
    "muscle_group": "shoulders",
    "equipment": [
      "barbell"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "vertical_push",
    "image_url": "/images/exercises/military-press.jpg",
    "video_url": "/videos/exercises/military-press.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "ex-palmar-fascia-lacrosse-ball",
    "name": "Palm Release",
    "slug": "palmar-fascia-lacrosse-ball",
    "description": "Palm Release targeting palmar.",
    "instructions": [
      "Pin the ball under the palm on a table",
      "Roll in small circles",
      "Open and close the fingers as you roll"
    ],
    "tips": [
      "Pin the ball under the palm on a table",
      "Roll in small circles",
      "Open and close the fingers as you roll"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "palmar",
    "secondary_muscles": [
      "forearm"
    ],
    "muscle_group": "forearms",
    "equipment": [
      "none"
    ],
    "difficulty": "beginner",
    "exercise_type": "stretching",
    "movement_pattern": "recovery",
    "image_url": "/images/exercises/palmar-fascia-lacrosse-ball.jpg",
    "video_url": "/videos/exercises/palmar-fascia-lacrosse-ball.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-plantar-fascia-lacrosse-ball",
    "name": "Plantar Fascia Release",
    "slug": "plantar-fascia-lacrosse-ball",
    "description": "Plantar Fascia Release targeting plantar.",
    "instructions": [
      "Stand and place the ball under the arch",
      "Roll heel to toe with light pressure",
      "Spend extra time on tender spots"
    ],
    "tips": [
      "Stand and place the ball under the arch",
      "Roll heel to toe with light pressure",
      "Spend extra time on tender spots"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "plantar",
    "secondary_muscles": [],
    "muscle_group": "calves",
    "equipment": [
      "none"
    ],
    "difficulty": "beginner",
    "exercise_type": "stretching",
    "movement_pattern": "recovery",
    "image_url": "/images/exercises/plantar-fascia-lacrosse-ball.jpg",
    "video_url": "/videos/exercises/plantar-fascia-lacrosse-ball.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ff272c83-edff-4947-b4e1-8fa130b26947",
    "name": "Preacher Curl",
    "slug": "preacher-curl",
    "description": "Isolates the biceps by eliminating momentum from the rest of the body.",
    "instructions": [
      "Sit at a preacher bench and grab the EZ bar.",
      "Rest your upper arms flat on the pad.",
      "Curl the bar up.",
      "Lower it until your arms are fully extended."
    ],
    "tips": [
      "Don't lift your elbows off the pad.",
      "Focus on the stretch at the bottom."
    ],
    "common_mistakes": [
      "Using too heavy a weight and straining the biceps tendon.",
      "Short-changing the range of motion."
    ],
    "primary_muscle": "Biceps Brachii",
    "secondary_muscles": [
      "Brachialis"
    ],
    "muscle_group": "biceps",
    "equipment": [
      "barbell",
      "machine"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/dumbbell-hammer-preacher-curl.jpg",
    "video_url": "/videos/exercises/dumbbell-hammer-preacher-curl.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "7b1003d0-db66-4a87-ba9e-03dd35108d34",
    "name": "Pull-Up",
    "slug": "pull-up",
    "description": "A classic bodyweight exercise that builds upper body strength, primarily targeting the lats and biceps.",
    "instructions": [
      "Grab the pull-up bar with an overhand grip slightly wider than shoulder-width.",
      "Hang freely with arms fully extended.",
      "Pull yourself up until your chin clears the bar.",
      "Lower yourself slowly back to the starting position."
    ],
    "tips": [
      "Keep your core engaged to prevent swinging.",
      "Focus on pulling your elbows down to your sides.",
      "Squeeze your shoulder blades together at the top."
    ],
    "common_mistakes": [
      "Using momentum (kipping) instead of strict form.",
      "Not completing the full range of motion (half reps).",
      "Shrugging the shoulders towards the ears."
    ],
    "primary_muscle": "Latissimus Dorsi",
    "secondary_muscles": [
      "Biceps Brachii",
      "Rhomboids",
      "Lower Trapezius",
      "Core"
    ],
    "muscle_group": "back",
    "equipment": [
      "pull_up_bar",
      "bodyweight"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "vertical_pull",
    "image_url": "/images/exercises/wide-grip-pull-up.jpg",
    "video_url": "/videos/exercises/wide-grip-pull-up.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "ex-reverse-grip-barbell-curl",
    "name": "Reverse-Grip EZ Curl",
    "slug": "reverse-grip-barbell-curl",
    "description": "Reverse-Grip EZ Curl targeting forearm.",
    "instructions": [
      "Overhand grip on the angled part of the bar",
      "Keep wrists neutral as you curl",
      "Lower under control"
    ],
    "tips": [
      "Overhand grip on the angled part of the bar",
      "Keep wrists neutral as you curl",
      "Lower under control"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "forearm",
    "secondary_muscles": [
      "biceps"
    ],
    "muscle_group": "forearms",
    "equipment": [
      "barbell"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/reverse-grip-barbell-curl.jpg",
    "video_url": "/videos/exercises/reverse-grip-barbell-curl.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "3572bc71-27ec-4a56-a84e-7b7bcd6b3a31",
    "name": "Romanian Deadlift",
    "slug": "romanian-deadlift",
    "description": "A hinge movement that heavily targets the hamstrings and glutes without starting from the floor.",
    "instructions": [
      "Hold a barbell at hip level.",
      "Keeping legs mostly straight (slight bend in knees), hinge at the hips.",
      "Push your hips back as far as possible, lowering the bar along your legs.",
      "Squeeze glutes to return to the top."
    ],
    "tips": [
      "Keep the bar touching or very close to your legs.",
      "Stop when you feel a deep stretch in the hamstrings."
    ],
    "common_mistakes": [
      "Rounding the lower back.",
      "Bending the knees too much (turning it into a squat)."
    ],
    "primary_muscle": "Hamstrings",
    "secondary_muscles": [
      "Glutes",
      "Erector Spinae"
    ],
    "muscle_group": "legs",
    "equipment": [
      "barbell"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "hinge",
    "image_url": "/images/exercises/stiff-leg-deadlift.jpg",
    "video_url": "/videos/exercises/stiff-leg-deadlift.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "16df31e5-0472-484d-83bf-4c77492c09a5",
    "name": "Seated Cable Row",
    "slug": "seated-cable-row",
    "description": "A horizontal pulling movement that targets the mid-back.",
    "instructions": [
      "Sit at a low pulley machine with a V-bar attachment.",
      "Keep your back straight and knees slightly bent.",
      "Pull the handle to your abdomen.",
      "Slowly extend your arms back out."
    ],
    "tips": [
      "Keep your chest up and shoulders back.",
      "Don't lean too far forward or back."
    ],
    "common_mistakes": [
      "Using the lower back to heave the weight.",
      "Rounding the shoulders forward."
    ],
    "primary_muscle": "Rhomboids",
    "secondary_muscles": [
      "Latissimus Dorsi",
      "Trapezius",
      "Biceps"
    ],
    "muscle_group": "back",
    "equipment": [
      "cable",
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "horizontal_pull",
    "image_url": "/images/exercises/seated-cable-row.jpg",
    "video_url": "/videos/exercises/seated-cable-row.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-seated-calf-raise",
    "name": "Seated Calf Raise",
    "slug": "seated-calf-raise",
    "description": "A seated machine calf exercise where you raise and lower your heels to train the soleus through ankle plantarflexion.",
    "instructions": [
      "Adjust the seat so the thigh pad rests securely on your thighs with your knees bent about 90 degrees.",
      "Place the balls of your feet on the footplate with your heels hanging off the edge.",
      "Grip the handles or seat and lift your heels to take the weight onto your calves.",
      "Press through the balls of your feet to raise your heels as high as you can.",
      "Pause briefly at the top while keeping your toes planted.",
      "Lower your heels slowly until you feel a stretch in your calves, then repeat."
    ],
    "tips": [
      "Drive through big toe",
      "Lift heels straight up",
      "Control the lowering",
      "Keep knees still"
    ],
    "common_mistakes": [
      "Bouncing out of the bottom instead of lowering under control.",
      "Letting the knees shift up and down during the rep.",
      "Rolling the feet outward or inward on the platform.",
      "Using only a short top-half range of motion."
    ],
    "primary_muscle": "calves",
    "secondary_muscles": [],
    "muscle_group": "calves",
    "equipment": [
      "machine"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/seated-calf-raise.jpg",
    "video_url": "/videos/exercises/seated-calf-raise.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-seated-barbell-wrist-curl",
    "name": "Seated Wrist Curl",
    "slug": "seated-barbell-wrist-curl",
    "description": "Seated Wrist Curl targeting forearm.",
    "instructions": [
      "Forearms rest on the thighs, palms up",
      "Let the bar roll to the fingertips",
      "Curl the wrists up and squeeze"
    ],
    "tips": [
      "Forearms rest on the thighs, palms up",
      "Let the bar roll to the fingertips",
      "Curl the wrists up and squeeze"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "forearm",
    "secondary_muscles": [],
    "muscle_group": "forearms",
    "equipment": [
      "barbell",
      "bench"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/seated-barbell-wrist-curl.jpg",
    "video_url": "/videos/exercises/seated-barbell-wrist-curl.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ba306df7-38e0-4911-bf54-41f90459be2d",
    "name": "Skull Crushers",
    "slug": "skull-crushers",
    "description": "An effective exercise for targeting the long head of the triceps.",
    "instructions": [
      "Lie on a flat bench holding an EZ bar over your chest.",
      "Keep your upper arms stationary and lower the bar to your forehead.",
      "Extend your arms back to the starting position."
    ],
    "tips": [
      "Angle your arms slightly back towards your head to keep tension on the triceps.",
      "Control the weight on the way down."
    ],
    "common_mistakes": [
      "Flaring the elbows out too much.",
      "Moving the upper arms (turning it into a pullover)."
    ],
    "primary_muscle": "Triceps Brachii",
    "secondary_muscles": [],
    "muscle_group": "triceps",
    "equipment": [
      "barbell",
      "bench"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/ez-bar-skullcrusher.jpg",
    "video_url": "/videos/exercises/ez-bar-skullcrusher.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-split-stance-cable-lift",
    "name": "Split-Stance Cable Lift",
    "slug": "split-stance-cable-lift",
    "description": "A standing cable core exercise that lifts the handle diagonally across the body to train the abs and obliques.",
    "instructions": [
      "Set the cable handle to a low position and stand side-on to the machine with your feet about shoulder-width apart.",
      "Hold the handle with both hands near the hip closest to the machine and straighten your arms with a soft bend in the elbows.",
      "Brace your core and turn your chest slightly toward the handle without rounding your back.",
      "Pull the handle diagonally up and across your body toward the opposite shoulder by rotating your torso and lifting your arms together.",
      "Pause briefly at the top with your hips mostly facing forward and your arms extended.",
      "Lower the handle back along the same diagonal path to the starting hip under control.",
      "Complete all reps on one side, then turn around and repeat on the other side."
    ],
    "tips": [
      "Brace your core",
      "Rotate through your torso",
      "Keep arms long",
      "Control the return"
    ],
    "common_mistakes": [
      "Bending the elbows and turning it into an arm pull",
      "Twisting the knees inward instead of rotating the torso",
      "Leaning back or arching the lower back at the top",
      "Letting the weight snap back down without control"
    ],
    "primary_muscle": "obliques",
    "secondary_muscles": [
      "glutes"
    ],
    "muscle_group": "core",
    "equipment": [
      "cable"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/split-stance-cable-lift.jpg",
    "video_url": "/videos/exercises/split-stance-cable-lift.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-exercise-ball-dumbbell-bench-press",
    "name": "Stability Ball Dumbbell Press",
    "slug": "exercise-ball-dumbbell-bench-press",
    "description": "Stability Ball Dumbbell Press targeting chest.",
    "instructions": [
      "Rest head and upper back on the ball, hips level",
      "Squeeze glutes to keep a flat bridge",
      "Press dumbbells up over the chest"
    ],
    "tips": [
      "Rest head and upper back on the ball, hips level",
      "Squeeze glutes to keep a flat bridge",
      "Press dumbbells up over the chest"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "chest",
    "secondary_muscles": [
      "abs",
      "triceps"
    ],
    "muscle_group": "chest",
    "equipment": [
      "dumbbell",
      "bodyweight"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "compound",
    "image_url": "/images/exercises/exercise-ball-dumbbell-bench-press.jpg",
    "video_url": "/videos/exercises/exercise-ball-dumbbell-bench-press.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-exercise-ball-leg-curl",
    "name": "Stability Ball Leg Curl",
    "slug": "exercise-ball-leg-curl",
    "description": "A hamstring-focused curl using a stability ball for both resistance and core engagement.",
    "instructions": [
      "Lie face up on the floor, arms at your sides, heels on a stability ball.",
      "Lift hips to form a straight line from shoulders to heels.",
      "Bend knees to roll the ball toward your glutes.",
      "Pause and squeeze your hamstrings.",
      "Extend your legs to roll the ball back out."
    ],
    "tips": [
      "Hips up",
      "Control movement",
      "Don’t let hips sag",
      "Engage core"
    ],
    "common_mistakes": [
      "Letting hips drop",
      "Rapid reps",
      "Not extending legs fully"
    ],
    "primary_muscle": "hamstrings",
    "secondary_muscles": [
      "glutes"
    ],
    "muscle_group": "hamstrings",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/exercise-ball-leg-curl.jpg",
    "video_url": "/videos/exercises/exercise-ball-leg-curl.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-exercise-ball-wall-squat",
    "name": "Stability Ball Wall Squat",
    "slug": "exercise-ball-wall-squat",
    "description": "Stability Ball Wall Squat targeting quads.",
    "instructions": [
      "Ball between the lower back and the wall",
      "Squat down with the ball rolling with you",
      "Stand tall and squeeze the glutes"
    ],
    "tips": [
      "Ball between the lower back and the wall",
      "Squat down with the ball rolling with you",
      "Stand tall and squeeze the glutes"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "quads",
    "secondary_muscles": [
      "glutes"
    ],
    "muscle_group": "quads",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "compound",
    "image_url": "/images/exercises/exercise-ball-wall-squat.jpg",
    "video_url": "/videos/exercises/exercise-ball-wall-squat.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "d3e26ad9-a39f-4308-802a-ff6a2d728f4a",
    "name": "Straight-Arm Cable Pulldown",
    "slug": "straight-arm-cable-pulldown",
    "description": "An isolation exercise targeting the lats and teres major without triceps or biceps exhaustion.",
    "instructions": [
      "Attach a straight bar or rope to a high cable pulley.",
      "Stand back with arms extended overhead with slight elbow bend and torso hinged 20 degrees.",
      "Pull the bar down toward your upper thighs in an arc while keeping arms straight.",
      "Squeeze lats hard at bottom, then return under control."
    ],
    "tips": [
      "Focus on depressing and retracting shoulder blades.",
      "Do not bend elbows during the stroke."
    ],
    "common_mistakes": [
      "Turning the movement into a triceps pushdown by bending elbows.",
      "Swinging the upper body."
    ],
    "primary_muscle": "Latissimus Dorsi",
    "secondary_muscles": [
      "Teres Major",
      "Triceps Brachii",
      "Abdominals"
    ],
    "muscle_group": "back",
    "equipment": [
      "cable"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "vertical_pull",
    "image_url": "/images/exercises/straight-arm-lat-pull-down.jpg",
    "video_url": "/videos/exercises/straight-arm-lat-pull-down.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-07T06:25:30.471637+00:00",
    "updated_at": "2026-09-07T06:25:30.471637+00:00"
  },
  {
    "id": "a09ebd73-5c55-4f38-902f-b258cc159b40",
    "name": "Straight-Arm Pulldown",
    "slug": "straight-arm-pulldown",
    "description": "An isolation exercise for the lats, great for learning lat engagement.",
    "instructions": [
      "Attach a straight bar to a high cable pulley.",
      "Stand facing the machine, grab the bar with straight arms.",
      "Push the bar down in an arc to your thighs.",
      "Slowly let it back up."
    ],
    "tips": [
      "Keep a slight bend in the elbows but lock them in position.",
      "Focus on the lat stretch."
    ],
    "common_mistakes": [
      "Bending the elbows (turning it into a tricep pushdown).",
      "Using the shoulders too much."
    ],
    "primary_muscle": "Latissimus Dorsi",
    "secondary_muscles": [
      "Teres Major"
    ],
    "muscle_group": "back",
    "equipment": [
      "cable"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/straight-arm-lat-pull-down.jpg",
    "video_url": "/videos/exercises/straight-arm-lat-pull-down.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-superman",
    "name": "Superman",
    "slug": "superman",
    "description": "Superman targeting lowerBack.",
    "instructions": [
      "Lie face down, arms extended",
      "Lift arms and legs together",
      "Hold two seconds at the top"
    ],
    "tips": [
      "Lie face down, arms extended",
      "Lift arms and legs together",
      "Hold two seconds at the top"
    ],
    "common_mistakes": [
      "Using momentum instead of controlled range of motion."
    ],
    "primary_muscle": "lowerBack",
    "secondary_muscles": [
      "glutes"
    ],
    "muscle_group": "back",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "beginner",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/superman.jpg",
    "video_url": "/videos/exercises/superman.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ca8ca95a-93fe-4c68-b14a-ffcda965153c",
    "name": "T-Bar Row",
    "slug": "t-bar-row",
    "description": "A rowing variation that allows for heavy loads and targets the mid-back and lats.",
    "instructions": [
      "Stand over the T-bar apparatus.",
      "Hinge at the hips and grab the handles.",
      "Pull the weight to your chest.",
      "Lower under control."
    ],
    "tips": [
      "Keep your lower back straight and core braced.",
      "Use a full range of motion."
    ],
    "common_mistakes": [
      "Rounding the back.",
      "Using too much momentum."
    ],
    "primary_muscle": "Latissimus Dorsi",
    "secondary_muscles": [
      "Rhomboids",
      "Trapezius",
      "Biceps"
    ],
    "muscle_group": "back",
    "equipment": [
      "machine"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "horizontal_pull",
    "image_url": "/images/exercises/machine-t-bar-row.jpg",
    "video_url": "/videos/exercises/machine-t-bar-row.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-09-04T10:02:30.959627+00:00",
    "updated_at": "2026-09-04T10:02:30.959627+00:00"
  },
  {
    "id": "ex-weighted-crunch",
    "name": "Weighted Plate Crunch",
    "slug": "weighted-crunch",
    "description": "A crunch variant with straight legs held vertically to challenge upper abdominals.",
    "instructions": [
      "Lie on back, legs straight up, feet flexed.",
      "Place arms beside you or hands behind head.",
      "Engage core, lift head and shoulders toward legs.",
      "Pause at top, exhale.",
      "Lower down with control."
    ],
    "tips": [
      "Chin tucked",
      "Reach toward ceiling",
      "Don't strain neck",
      "Slow movement"
    ],
    "common_mistakes": [
      "Jerking up",
      "Using momentum",
      "Flaring elbows"
    ],
    "primary_muscle": "abs",
    "secondary_muscles": [],
    "muscle_group": "core",
    "equipment": [
      "dumbbell"
    ],
    "difficulty": "intermediate",
    "exercise_type": "strength",
    "movement_pattern": "isolation",
    "image_url": "/images/exercises/weighted-crunch.jpg",
    "video_url": "/videos/exercises/weighted-crunch.mp4",
    "is_compound": false,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  },
  {
    "id": "ex-weighted-tricep-dips",
    "name": "Weighted Tricep Dip",
    "slug": "weighted-tricep-dips",
    "description": "A bodyweight exercise that targets the triceps through a pressing motion while lowering and raising the body.",
    "instructions": [
      "Sit on a bench or chair with hands gripping the edge.",
      "Extend legs forward and slide hips off the seat.",
      "Lower body by bending elbows to 90 degrees.",
      "Press through palms to straighten arms and lift body.",
      "Repeat for reps."
    ],
    "tips": [
      "Keep elbows close to your body",
      "Lower slowly",
      "Press through your palms",
      "Avoid shrugging shoulders"
    ],
    "common_mistakes": [
      "Letting shoulders roll forward",
      "Dropping hips too low",
      "Elbows flaring out"
    ],
    "primary_muscle": "triceps",
    "secondary_muscles": [
      "chest"
    ],
    "muscle_group": "triceps",
    "equipment": [
      "bodyweight"
    ],
    "difficulty": "advanced",
    "exercise_type": "strength",
    "movement_pattern": "compound",
    "image_url": "/images/exercises/weighted-tricep-dips.jpg",
    "video_url": "/videos/exercises/weighted-tricep-dips.mp4",
    "is_compound": true,
    "is_unilateral": false,
    "created_at": "2026-12-03T00:00:00.000Z",
    "updated_at": "2026-12-03T00:00:00.000Z"
  }
]
