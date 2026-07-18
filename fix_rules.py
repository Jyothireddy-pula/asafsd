import os

filepath = "firestore.rules"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

new_rule = """    match /messages/{messageId} {
      allow create: if request.resource.data.keys().hasAll(['name', 'contact', 'message', 'timestamp']) &&
                       request.resource.data.name is string && request.resource.data.name.size() > 0 && request.resource.data.name.size() < 200 &&
                       request.resource.data.contact is string && request.resource.data.contact.size() > 0 && request.resource.data.contact.size() < 200 &&
                       request.resource.data.message is string && request.resource.data.message.size() > 0 && request.resource.data.message.size() < 10000;
      allow read: if true;
      allow update, delete: if false;
    }

    // Default deny catch-all"""

content = content.replace("    // Default deny catch-all", new_rule)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(content)

print("Done")
