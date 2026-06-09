from database.models import RuntimeLog


def create_log(db, level, message, source):

    log = RuntimeLog(
        level=level,
        message=message,
        source=source
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log