package alljdbcprogs;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;
public class Insertdata {
	public static void main(String a[])
	throws Exception
	{

		Class.forName("com.mysql.cj.jdbc.Driver");  //throws CNFException
		Connection con=DriverManager.getConnection("" +"jdbc:mysql://localhost/ar","root","manager");

		Statement stmt=con.createStatement();
		String vsql="insert into Student2 Values(5,'xxx',22,'hn')";
		String vsql1="insert into Student2 Values(114,'yyy',22,'mn')";
		String vsql2="insert into Student2 Values(171,'abc',22,'km')";
		String vsql3="insert into Student2 Values(16,'abc',22,'gh')";
		stmt.executeUpdate(vsql);
		stmt.executeUpdate(vsql1);
		stmt.executeUpdate(vsql2);
		stmt.executeUpdate(vsql3);
		//System.out.println(stmt.executeUpdate(vsql2));
		}
		}

