package com.cl.entity;

import com.baomidou.mybatisplus.annotations.TableId;
import com.baomidou.mybatisplus.annotations.TableName;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.lang.reflect.InvocationTargetException;

import java.io.Serializable;
import java.util.Date;
import java.util.List;
import java.math.BigDecimal;

import org.springframework.format.annotation.DateTimeFormat;
import com.fasterxml.jackson.annotation.JsonFormat;
import org.apache.commons.beanutils.BeanUtils;
import com.baomidou.mybatisplus.annotations.TableField;
import com.baomidou.mybatisplus.enums.FieldFill;
import com.baomidou.mybatisplus.enums.IdType;


/**
 * 托管需求
 * 数据库通用操作实体类（普通增删改查）
 * @author
 * @email
 * @date 2025-12-26
 */
@TableName("tuoguanxuqiu")
public class TuoguanxuqiuEntity<T> implements Serializable {
	private static final long serialVersionUID = 1L;


	public TuoguanxuqiuEntity() {

	}

	public TuoguanxuqiuEntity(T t) {
		try {
			BeanUtils.copyProperties(this, t);
		} catch (IllegalAccessException | InvocationTargetException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}

	/**
	 * 主键id
	 */
	@TableId
	private Long id;
	/**
	 * 需求编号
	 */
	private String xuqiubianhao;

	/**
	 * 宠物ID
	 */
	private Long chongwuId;

	/**
	 * 宠物名称
	 */
	private String chongwumingcheng;

	/**
	 * 宠物类型
	 */
	private String chongwuleixing;

	/**
	 * 托管类型
	 */
	private String tuoguanleixing;

	/**
	 * 托管天数
	 */
	private Integer tuoguantianshu;

	/**
	 * 开始时间
	 */
	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date kaishishijian;

	/**
	 * 结束时间
	 */
	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date jieshushijian;

	/**
	 * 特殊需求
	 */
	private String teshuxuqiu;

	/**
	 * 预计费用
	 */
	private BigDecimal yujiafeiyong;

	/**
	 * 需求状态
	 */
	private String xuqiuzhuangtai;

	/**
	 * 用户ID
	 */
	private Long yonghuId;

	/**
	 * 用户姓名
	 */
	private String yonghuxingming;

	/**
	 * 联系电话
	 */
	private String lianxidianhua;


	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date addtime;

	public Date getAddtime() {
		return addtime;
	}
	public void setAddtime(Date addtime) {
		this.addtime = addtime;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
	/**
	 * 设置：需求编号
	 */
	public void setXuqiubianhao(String xuqiubianhao) {
		this.xuqiubianhao = xuqiubianhao;
	}
	/**
	 * 获取：需求编号
	 */
	public String getXuqiubianhao() {
		return xuqiubianhao;
	}
	/**
	 * 设置：宠物ID
	 */
	public void setChongwuId(Long chongwuId) {
		this.chongwuId = chongwuId;
	}
	/**
	 * 获取：宠物ID
	 */
	public Long getChongwuId() {
		return chongwuId;
	}
	/**
	 * 设置：宠物名称
	 */
	public void setChongwumingcheng(String chongwumingcheng) {
		this.chongwumingcheng = chongwumingcheng;
	}
	/**
	 * 获取：宠物名称
	 */
	public String getChongwumingcheng() {
		return chongwumingcheng;
	}
	/**
	 * 设置：宠物类型
	 */
	public void setChongwuleixing(String chongwuleixing) {
		this.chongwuleixing = chongwuleixing;
	}
	/**
	 * 获取：宠物类型
	 */
	public String getChongwuleixing() {
		return chongwuleixing;
	}
	/**
	 * 设置：托管类型
	 */
	public void setTuoguanleixing(String tuoguanleixing) {
		this.tuoguanleixing = tuoguanleixing;
	}
	/**
	 * 获取：托管类型
	 */
	public String getTuoguanleixing() {
		return tuoguanleixing;
	}
	/**
	 * 设置：托管天数
	 */
	public void setTuoguantianshu(Integer tuoguantianshu) {
		this.tuoguantianshu = tuoguantianshu;
	}
	/**
	 * 获取：托管天数
	 */
	public Integer getTuoguantianshu() {
		return tuoguantianshu;
	}
	/**
	 * 设置：开始时间
	 */
	public void setKaishishijian(Date kaishishijian) {
		this.kaishishijian = kaishishijian;
	}
	/**
	 * 获取：开始时间
	 */
	public Date getKaishishijian() {
		return kaishishijian;
	}
	/**
	 * 设置：结束时间
	 */
	public void setJieshushijian(Date jieshushijian) {
		this.jieshushijian = jieshushijian;
	}
	/**
	 * 获取：结束时间
	 */
	public Date getJieshushijian() {
		return jieshushijian;
	}
	/**
	 * 设置：特殊需求
	 */
	public void setTeshuxuqiu(String teshuxuqiu) {
		this.teshuxuqiu = teshuxuqiu;
	}
	/**
	 * 获取：特殊需求
	 */
	public String getTeshuxuqiu() {
		return teshuxuqiu;
	}
	/**
	 * 设置：预计费用
	 */
	public void setYujiafeiyong(BigDecimal yujiafeiyong) {
		this.yujiafeiyong = yujiafeiyong;
	}
	/**
	 * 获取：预计费用
	 */
	public BigDecimal getYujiafeiyong() {
		return yujiafeiyong;
	}
	/**
	 * 设置：需求状态
	 */
	public void setXuqiuzhuangtai(String xuqiuzhuangtai) {
		this.xuqiuzhuangtai = xuqiuzhuangtai;
	}
	/**
	 * 获取：需求状态
	 */
	public String getXuqiuzhuangtai() {
		return xuqiuzhuangtai;
	}
	/**
	 * 设置：用户ID
	 */
	public void setYonghuId(Long yonghuId) {
		this.yonghuId = yonghuId;
	}
	/**
	 * 获取：用户ID
	 */
	public Long getYonghuId() {
		return yonghuId;
	}
	/**
	 * 设置：用户姓名
	 */
	public void setYonghuxingming(String yonghuxingming) {
		this.yonghuxingming = yonghuxingming;
	}
	/**
	 * 获取：用户姓名
	 */
	public String getYonghuxingming() {
		return yonghuxingming;
	}
	/**
	 * 设置：联系电话
	 */
	public void setLianxidianhua(String lianxidianhua) {
		this.lianxidianhua = lianxidianhua;
	}
	/**
	 * 获取：联系电话
	 */
	public String getLianxidianhua() {
		return lianxidianhua;
	}

}
