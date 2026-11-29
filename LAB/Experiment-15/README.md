# Experiment 15 – Django To-Do Application

## Summary
A full-stack Django To-Do web application implementing MTV (Model-Template-View) architecture, SQLite persistence, reusable partial templates, task creation, completion toggling, deletion, and automated Django unit tests.

## Files
- [`manage.py`](manage.py): Django management CLI
- `todo_project/`: Project settings, root URLs, WSGI/ASGI entrypoints
- `todo/`: App models (`Task`), views (`task_list`, `add_task`, `toggle_task`, `delete_task`), URLs, templates, migrations, and `tests.py`
- `static/`: CSS and JS assets

## How to Run
```bash
python manage.py migrate
python manage.py runserver
```
Run tests with:
```bash
python manage.py test
```

## Output Preview
![Exp15 Browser Output](../screenshots/exp15_output.png)
![Exp15 Terminal & Tests Output](../screenshots/exp15_terminal_tests.jpg)
