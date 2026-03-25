import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras import layers, models
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping
import json, os

# ── GPU SETUP ──────────────────────────────────────────────────────────────
gpus = tf.config.list_physical_devices('GPU')
if gpus:
    tf.config.experimental.set_memory_growth(gpus[0], True)
    print("✅ RTX 4050 GPU ready!")
else:
    print("⚠️ No GPU — using CPU")

# ── PATHS ──────────────────────────────────────────────────────────────────
BASE = r"D:\CROP_DIAGNOSIS\New Plant Diseases Dataset(Augmented)"
TRAIN_DIR = os.path.join(BASE, "train")
VALID_DIR = os.path.join(BASE, "valid")
MODEL_PATH = r"D:\CROP_DIAGNOSIS\backend\model\plant_disease_model.h5"
CLASS_PATH = r"D:\CROP_DIAGNOSIS\backend\model\class_names.json"

os.makedirs(r"D:\CROP_DIAGNOSIS\backend\model", exist_ok=True)

# ── CHECK PATHS ────────────────────────────────────────────────────────────
print(f"\n📂 Checking paths...")
print(f"Train exists: {os.path.exists(TRAIN_DIR)}")
print(f"Valid exists: {os.path.exists(VALID_DIR)}")

if not os.path.exists(TRAIN_DIR):
    # Try nested path
    BASE2 = r"D:\CROP_DIAGNOSIS\New Plant Diseases Dataset(Augmented)\New Plant Diseases Dataset(Augmented)"
    TRAIN_DIR = os.path.join(BASE2, "train")
    VALID_DIR = os.path.join(BASE2, "valid")
    print(f"Trying nested path...")
    print(f"Train exists: {os.path.exists(TRAIN_DIR)}")
    print(f"Valid exists: {os.path.exists(VALID_DIR)}")

if not os.path.exists(TRAIN_DIR):
    print("❌ Dataset not found! Check your path.")
    exit()

print(f"✅ Dataset found at: {TRAIN_DIR}")

# ── LOAD DATA ──────────────────────────────────────────────────────────────
print("\n📂 Loading dataset...")

train_gen = ImageDataGenerator(
    rescale=1./255,
    horizontal_flip=True,
    zoom_range=0.2,
    rotation_range=20
)
valid_gen = ImageDataGenerator(rescale=1./255)

train_data = train_gen.flow_from_directory(
    TRAIN_DIR,
    target_size=(224, 224),
    batch_size=32,
    class_mode='categorical'
)
valid_data = valid_gen.flow_from_directory(
    VALID_DIR,
    target_size=(224, 224),
    batch_size=32,
    class_mode='categorical'
)

NUM_CLASSES = len(train_data.class_indices)
print(f"✅ {NUM_CLASSES} classes found!")

# ── SAVE CLASS NAMES ───────────────────────────────────────────────────────
class_names = [None] * NUM_CLASSES
for name, idx in train_data.class_indices.items():
    class_names[idx] = name
with open(CLASS_PATH, 'w') as f:
    json.dump(class_names, f)
print("✅ class_names.json saved!")


print("\n🔧 Building MobileNetV2 model...")

base = MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights='imagenet'
)
base.trainable = False

model = models.Sequential([
    base,
    layers.GlobalAveragePooling2D(),
    layers.BatchNormalization(),
    layers.Dense(256, activation='relu'),
    layers.Dropout(0.3),
    layers.Dense(NUM_CLASSES, activation='softmax')
])

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

model.summary()


print("\n🚀 Training started on RTX 4050...")

model.fit(
    train_data,
    validation_data=valid_data,
    epochs=10,
    callbacks=[
        ModelCheckpoint(
            MODEL_PATH,
            monitor='val_accuracy',
            save_best_only=True,
            verbose=1
        ),
        EarlyStopping(
            monitor='val_accuracy',
            patience=3,
            verbose=1
        )
    ]
)

print(f"\n✅ TRAINING DONE!")
print(f"📦 Model → {MODEL_PATH}")
print(f"📋 Classes → {CLASS_PATH}")