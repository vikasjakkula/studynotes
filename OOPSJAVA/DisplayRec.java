package alljdbcprogs;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
public class DisplayRec {
	public static void main(String a[])
	throws Exception
	{

		Class.forName("com.mysql.cj.jdbc.Driver");  //throws CNFException
		Connection con=DriverManager.getConnection("" +"jdbc:mysql://localhost/ar","root","manager");

		Statement stmt=con.createStatement();
		String vsql="select * from student1";
		ResultSet rs=stmt.executeQuery(vsql);
		System.out.println(rs.getClass());
		while(rs.next())
		{
		System.out.println("current Row-->"+rs.getRow());
		System.out.println(rs.getString("sid"));
		System.out.println(rs.getString("sname"));
		System.out.println(rs.getString("age"));
		System.out.println(rs.getString("address"));
		}
		}
		}

