package alljdbcprogs;
import java.sql.*;
public class CreateTable {
	public static void main(String a[])
	throws Exception
	{

		Class.forName("com.mysql.cj.jdbc.Driver");  //throws CNFException
		Connection con=DriverManager.getConnection("" +"jdbc:mysql://localhost/ar","root","manager");

	Statement stmt=con.createStatement();
	String v="create table student3(sid int primary key,sname Varchar(20),age int,address Varchar(20))";
	stmt.executeUpdate(v);
	//System.out.println("Executed->"+v);
	}
	}
