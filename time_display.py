import tkinter as tk
from datetime import datetime

def update_time():
    now = datetime.now()
    formatted_time = now.strftime('%A, %B %d, %Y %H:%M:%S')
    label.config(text=formatted_time)
    root.after(1000, update_time)

# Setup GUI
root = tk.Tk()
root.title("Always-Aware Time Display")

label = tk.Label(root, font=("Helvetica", 24))
label.pack(pady=20)

update_time()
root.mainloop()
