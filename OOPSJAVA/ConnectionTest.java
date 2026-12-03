package alljdbcprogs;
import java.sql.*;
public class ConnectionTest
{
public static void main(String a[])throws Exception
{
Class.forName("com.mysql.cj.jdbc.Driver");  //throws CNFException
Connection con=DriverManager.getConnection("" +"jdbc:mysql://localhost/ar","root","manager");
System.out.println("------connected-------"+con.getClass());
}
}