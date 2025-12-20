import os
import glob

# Find all HTML files that still use old style.css or other outdated CSS
html_files = glob.glob("C:/Users/ymlt/Desktop/epcos/**/*.html", recursive=True)

# Filter only those that contain reference to old CSS files
files_with_old_css = []
for file_path in html_files:
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            # Check if file uses any old CSS but not the ultimate-modern-styles
            if ('style.css"' in content or 
                'modern-styles.css"' in content or 
                'modern-professional-styles.css"' in content) and \
               'ultimate-modern-styles.css' not in content:
                files_with_old_css.append(file_path)
    except:
        continue

print(f"Found {len(files_with_old_css)} files with old CSS references")

# Function to update CSS reference in a file
def update_css_reference(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            content = file.read()

        # Replace old CSS references with new one - handle different relative paths
        updated_content = content
        
        # Replace style.css references
        updated_content = updated_content.replace(
            'href="../assets/css/style.css"',
            'href="../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../assets/css/style.css"',
            'href="../../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../../assets/css/style.css"',
            'href="../../../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../../../assets/css/style.css"',
            'href="../../../../assets/css/ultimate-modern-styles.css"'
        )
        
        # Replace modern-styles.css references
        updated_content = updated_content.replace(
            'href="../assets/css/modern-styles.css"',
            'href="../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../assets/css/modern-styles.css"',
            'href="../../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../../assets/css/modern-styles.css"',
            'href="../../../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../../../assets/css/modern-styles.css"',
            'href="../../../../assets/css/ultimate-modern-styles.css"'
        )
        
        # Replace modern-professional-styles.css references
        updated_content = updated_content.replace(
            'href="../assets/css/modern-professional-styles.css"',
            'href="../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../assets/css/modern-professional-styles.css"',
            'href="../../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../../assets/css/modern-professional-styles.css"',
            'href="../../../assets/css/ultimate-modern-styles.css"'
        ).replace(
            'href="../../../../assets/css/modern-professional-styles.css"',
            'href="../../../../assets/css/ultimate-modern-styles.css"'
        )

        # Write the updated content back to the file only if changes were made
        if updated_content != content:
            with open(file_path, 'w', encoding='utf-8') as file:
                file.write(updated_content)

            print(f"Updated: {file_path}")
            return True
        else:
            print(f"No changes needed: {file_path}")
            return True

    except Exception as e:
        print(f"Error updating {file_path}: {str(e)}")
        return False

# Update all files in the list
updated_count = 0
failed_count = 0

for file_path in files_with_old_css:
    if os.path.exists(file_path):
        if update_css_reference(file_path):
            updated_count += 1
        else:
            failed_count += 1
    else:
        print(f"File not found: {file_path}")
        failed_count += 1

print(f"\nUpdate completed: {updated_count} files processed, {failed_count} files failed")