import sqlite3
import sys

def verify_certificate(cert_id):
    conn = sqlite3.connect('certificates.db')
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT certificate_id, student_name, project_title, category, 
               start_date, end_date, technologies, instructor_name, 
               issue_date, is_valid 
        FROM certificates 
        WHERE certificate_id = ?
    ''', (cert_id,))
    
    result = cursor.fetchone()
    conn.close()
    
    if result:
        print("=" * 60)
        print("CERTIFICATE VERIFICATION RESULT")
        print("=" * 60)
        print(f"Certificate ID:  {result[0]}")
        print(f"Student Name:    {result[1]}")
        print(f"Project Title:   {result[2]}")
        print(f"Category:        {result[3]}")
        print(f"Start Date:      {result[4]}")
        print(f"End Date:        {result[5]}")
        print(f"Technologies:    {result[6]}")
        print(f"Instructor:      {result[7]}")
        print(f"Issue Date:      {result[8]}")
        print(f"Status:          {'VALID ✓' if result[9] else 'REVOKED ✗'}")
        print("=" * 60)
        return True
    else:
        print(f"Certificate {cert_id} NOT FOUND in local database")
        return False

if __name__ == "__main__":
    cert_id = sys.argv[1] if len(sys.argv) > 1 else "NIT-FA5PNY0W"
    verify_certificate(cert_id)
