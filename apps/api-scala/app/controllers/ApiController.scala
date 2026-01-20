package controllers

import play.api.libs.json._
import play.api.mvc._
import java.time.Instant
import javax.inject._

case class ApiResponse[T](success: Boolean, data: Option[T], error: Option[String])

object ApiResponse {
  implicit def writes[T](implicit fmt: Writes[T]): Writes[ApiResponse[T]] = Json.writes[ApiResponse[T]]

  def ok[T](data: T): ApiResponse[T] = ApiResponse(true, Some(data), None)
  def error[T](msg: String): ApiResponse[T] = ApiResponse(false, None, Some(msg))
}

case class HelloData(message: String)
object HelloData {
  implicit val writes: Writes[HelloData] = Json.writes[HelloData]
}

case class HealthData(status: String, timestamp: String)
object HealthData {
  implicit val writes: Writes[HealthData] = Json.writes[HealthData]
}

@Singleton
class ApiController @Inject()(val controllerComponents: ControllerComponents) extends BaseController {

  def hello: Action[AnyContent] = Action {
    Ok(Json.toJson(ApiResponse.ok(HelloData("Hello from Scala Play Framework!"))))
  }

  def health: Action[AnyContent] = Action {
    Ok(Json.toJson(ApiResponse.ok(HealthData("ok", Instant.now.toString))))
  }
}
