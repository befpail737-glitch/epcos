import os
import glob

# List of files that still use old style.css (from the findstr command)
files_with_old_css = [
    "C:/Users/ymlt/Desktop/epcos/news/industry2.html",
    "C:/Users/ymlt/Desktop/epcos/news/industry3.html", 
    "C:/Users/ymlt/Desktop/epcos/news/news2.html",
    "C:/Users/ymlt/Desktop/epcos/news/news3.html",
    "C:/Users/ymlt/Desktop/epcos/news/news4.html",
    "C:/Users/ymlt/Desktop/epcos/news/news5.html",
    "C:/Users/ymlt/Desktop/epcos/news/technical1.html",
    "C:/Users/ymlt/Desktop/epcos/news/technical2.html",
    "C:/Users/ymlt/Desktop/epcos/news/technical3.html",
    "C:/Users/ymlt/Desktop/epcos/support/application-notes/aluminum-selection-guide.html",
    "C:/Users/ymlt/Desktop/epcos/support/application-notes.html",
    "C:/Users/ymlt/Desktop/epcos/support/blog.html",
    "C:/Users/ymlt/Desktop/epcos/support/emc-troubleshooting.html",
    "C:/Users/ymlt/Desktop/epcos/support/resources.html",
    "C:/Users/ymlt/Desktop/epcos/support/technical-docs.html",
    "C:/Users/ymlt/Desktop/epcos/support/tools/comparison.html"
]

# Function to update CSS reference in a file
def update_css_reference(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Replace old CSS reference with new one
        updated_content = content.replace(
            '<link rel="stylesheet" href="../assets/css/style.css">',
            '<link rel="stylesheet" href="../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../assets/css/style.css">',
            '<link rel="stylesheet" href="../../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../../assets/css/style.css">',
            '<link rel="stylesheet" href="../../../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../../../assets/css/style.css">',
            '<link rel="stylesheet" href="../../../../assets/css/ultimate-modern-styles.css">'
        )
        
        # Also check for modern-professional-styles.css and update to ultimate-modern-styles.css
        updated_content = updated_content.replace(
            '<link rel="stylesheet" href="../assets/css/modern-professional-styles.css">',
            '<link rel="stylesheet" href="../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../assets/css/modern-professional-styles.css">',
            '<link rel="stylesheet" href="../../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../../assets/css/modern-professional-styles.css">',
            '<link rel="stylesheet" href="../../../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../../../assets/css/modern-professional-styles.css">',
            '<link rel="stylesheet" href="../../../../assets/css/ultimate-modern-styles.css">'
        )

        # Also check for modern-styles.css and update to ultimate-modern-styles.css
        updated_content = updated_content.replace(
            '<link rel="stylesheet" href="../assets/css/modern-styles.css">',
            '<link rel="stylesheet" href="../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../assets/css/modern-styles.css">',
            '<link rel="stylesheet" href="../../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../../assets/css/modern-styles.css">',
            '<link rel="stylesheet" href="../../../assets/css/ultimate-modern-styles.css">'
        ).replace(
            '<link rel="stylesheet" href="../../../../assets/css/modern-styles.css">',
            '<link rel="stylesheet" href="../../../../assets/css/ultimate-modern-styles.css">'
        )

        # Also check for modern-professional-styles.css and update to ultimate-modern-styles.css (with href attribute)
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

        # Write the updated content back to the file
        with open(file_path, 'w', encoding='utf-8') as file:
            file.write(updated_content)

        print(f"Updated: {file_path}")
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

print(f"\nUpdate completed: {updated_count} files updated, {failed_count} files failed")